/* Reference runner for EdgeTX Switcher Config's simulation engine (not part of EdgeTX).
   Runs only when ORACLE_SCEN is set: loads RADIO/radio.yml and a model .yml with the firmware's own YAML reader,
   then plays a scenario with the firmware's own mixer (evalMixes) and logical switches.
   Scenario lines:  radio <path> | model <path> | reset | ana <i> <v> | sw <i> <-1|0|1> | fs <i> <0|1> | trim <fm> <i> <v> | write <path> | writeradio <path> | crsffm <text> | chans <32 values> | usb
                    step <n> (each step = 10 ms: switches read, evalMixes(1), every 10th step logicalSwitchesTimerTick()) | dump
   dump prints: D fm=<n> ch=<32 outputs> ls=<64 bits> gv=<15 values of the current flight mode> */
#include "gtests.h"
#include "storage/yaml/yaml_tree_walker.h"
#include "storage/yaml/yaml_parser.h"
#include "storage/yaml/yaml_datastructs.h"
#include "curves.h"
#include "crc.h"
#include "lua/lua_api.h"
#include "lua/lua_states.h"
#include "hal/rgbleds.h"
#include "boards/generic_stm32/rgb_leds.h"
#include "simpgmspace.h"
#include "usb_joystick.h"
#include <fstream>
#include <sstream>
#include <cstdlib>

extern uint8_t s_mixer_first_run_done;
extern void initCustomSwitches();
void logicalSwitchesTimerTick();
void processCrossfireTelemetryFrame(uint8_t module, uint8_t* rxBuffer, uint8_t rxBufferCount);
void doMixerPeriodicUpdates();
extern uint16_t sessionTimer;
extern uint8_t flightModeTransitionLast;
extern tmr10ms_t flightModeTransitionTime;
/* every tone the firmware asks for: audio.cpp calls this hook at the start of AudioQueue::playTone (one line added, see README.md) */
extern void (*oracleTone)(uint16_t freq, uint16_t len, uint16_t pause, uint8_t flags, int8_t freqIncr);
static FILE* toneOut = nullptr; static unsigned long toneTick = 0;
static void logTone(uint16_t f, uint16_t l, uint16_t p, uint8_t fl, int8_t inc){ if (toneOut) fprintf(toneOut, "B %lu %d %d %d %d %d\n", toneTick, f, l, p, fl, inc); }
extern int32_t act[MAX_MIXERS];
extern MixState mixState[MAX_MIXERS];

static bool loadYaml(const std::string& path, const YamlNode* nodes, uint8_t* data, size_t size, bool model)
{
  std::ifstream f(path, std::ios::binary);
  if (!f) return false;
  std::stringstream ss; ss << f.rdbuf(); std::string s = ss.str();
  if (s.rfind("checksum:", 0) == 0) s = s.substr(s.find('\n') + 1);   // read before the YAML (sdcard_yaml.cpp)
  memset(data, 0, size);
  if (model){
    initCustomSwitches();
    for (int p = 1; p < MAX_FLIGHT_MODES; p++) for (int i = 0; i < MAX_GVARS; i++) g_model.flightModeData[p].gvars[i] = GVAR_MAX + 1;
    g_model.rfAlarms.warning = 45; g_model.rfAlarms.critical = 42;
  }
  YamlTreeWalker tree; tree.reset(nodes, data);
  YamlParser yp; yp.init(YamlTreeWalker::get_parser_calls(), &tree);
  yp.set_eof();
  yp.parse(s.c_str(), s.size());
  return true;
}

TEST(Oracle, Run)
{
  const char* scen = getenv("ORACLE_SCEN");
  if (!scen) return;
  std::ifstream in(scen);
  FILE* out = fopen(getenv("ORACLE_OUT") ? getenv("ORACLE_OUT") : "/dev/stdout", "w");
  std::string cmd; unsigned long ticks = 0;
  while (in >> cmd){
    if (cmd == "radio"){ std::string p; in >> p; SYSTEM_RESET(); loadYaml(p, get_radiodata_nodes(), (uint8_t*)&g_eeGeneral, sizeof(g_eeGeneral), false); }
    else if (cmd == "model"){ std::string p; in >> p; loadYaml(p, get_modeldata_nodes(), (uint8_t*)&g_model, sizeof(g_model), true); loadCurves(); }
    else if (cmd == "reset"){
      memset(act, 0, sizeof(act)); memset(mixState, 0, sizeof(mixState));   // mixer lines as at power on (a batch loads many models in one run)
      for (int i = 0; i < MAX_ANALOG_INPUTS; i++) anaSetFiltered(i, 0);   // every stick and pot at the centre
      for (int i = 0; i < switchGetMaxAllSwitches(); i++) simuSetSwitch(i, -1);
      for (int i = 0; i < 2 * MAX_TRIMS; i++) simuSetTrim(i, false);
      for (int i = 0; i < 10; i++) keysPollingCycle();
      getTrimEvent();   // every trim button released
      logicalSwitchesReset(); logicalSwitchesInit(false);   // as at model load: Sticky kept only when persistent
      setFSStartupPosition();
      s_mixer_first_run_done = false;
      getSwitchesPosition(true); evalMixes(1); s_mixer_first_run_done = true; ticks = 0;
    }
    else if (cmd == "ana"){ int i, v; in >> i >> v; anaSetFiltered(i, v); }
    else if (cmd == "sw"){ int i, v; in >> i >> v; simuSetSwitch(i, v); }
    else if (cmd == "fs"){ int i, v; in >> i >> v; g_model.cfsSetState(i, v); }
    else if (cmd == "sticky"){ int i, v; in >> i >> v; uint8_t msg = (1 << 6) | (v ? (1 << 7) : 0) | (i & 0x3F); luaSetStickySwitchBuffer.write(msg); }   // Lua setStickySwitch(i, v)
    else if (cmd == "gvset"){ int g, fm, v; in >> g >> fm >> v; if (fm < MAX_FLIGHT_MODES && g < MAX_GVARS && v >= -GVAR_MAX && v <= GVAR_MAX) SET_GVAR(g, v, fm); }   // Lua model.setGlobalVariable(g, fm, v)
    else if (cmd == "trim"){ int fm, i, v; in >> fm >> i >> v; setTrimValue(fm, i, v); }
    else if (cmd == "trimkey"){ int idx, up, v; in >> idx >> up >> v; simuSetTrim(inputMappingConvertMode(idx) * 2 + up, v != 0); }   // a trim button (idx: Rud Ele Thr Ail)
    else if (cmd == "stept"){   /* as step, with the trim buttons: keys read, mixer, then checkTrims() (mixer.cpp doMixerPeriodicUpdates) */
      int n; in >> n;
      for (int k = 0; k < n; k++){
        g_tmr10ms++; keysPollingCycle(); getSwitchesPosition(false); evalMixes(1);
        if (++ticks % 10 == 0) logicalSwitchesTimerTick();
        checkTrims();
      }
    }
    else if (cmd == "syncb"){ for (int k = 0; k < 100; k++){ g_tmr10ms++; doMixerPeriodicUpdates(); } }   /* before "reset": one whole second, so that the static counters of doMixerPeriodicUpdates() start at 0 */
    else if (cmd == "resetb"){   /* after "reset": timers as at model load, sounds from the start */
      for (int i = 0; i < MAX_TIMERS; i++) timerReset(i);
      restoreTimers(); sessionTimer = 0; toneTick = 0; START_SILENCE_PERIOD(); mainRequestFlags = 0; toneOut = out; oracleTone = logTone;
      flightModeTransitionTime = get_tmr10ms(); flightModeTransitionLast = 255;
      memset(modelFunctionsContext.lastFunctionTime, 0, sizeof(modelFunctionsContext.lastFunctionTime)); memset(globalFunctionsContext.lastFunctionTime, 0, sizeof(globalFunctionsContext.lastFunctionTime));
    }
    else if (cmd == "stepb"){   /* one step = 10 ms with everything the radio does every 10 ms in the mixer task: timers, warnings, trims (doMixerPeriodicUpdates). Tones: B <step> <freq> <len> <pause> <flags> <incr> */
      int n; in >> n;
      for (int k = 0; k < n; k++){
        g_tmr10ms++; toneTick++; keysPollingCycle(); getSwitchesPosition(!s_mixer_first_run_done); evalMixes(1); doMixerPeriodicUpdates();
        if (mainRequestFlags & (1 << REQUEST_FLIGHT_RESET)){ mainRequestFlags &= ~(1 << REQUEST_FLIGHT_RESET); flightReset(false); }
      }
    }
    else if (cmd == "dumpb"){ fprintf(out, "M %d %d %d\n", (int)timersStates[0].val, (int)timersStates[1].val, (int)timersStates[2].val); }
    else if (cmd == "chans"){ for (int i = 0; i < MAX_OUTPUT_CHANNELS; i++){ int v = 0; in >> v; channelOutputs[i] = v; } }   /* values of the outputs, set by hand */
    else if (cmd == "usb"){   /* what the radio sends in "USB Joystick" mode (usb_joystick.cpp): the bytes of the report, in hexadecimal */
      setupUSBJoystick(); usbReport_t r = usbReport(); fprintf(out, "U "); for (int i = 0; i < r.size; i++) fprintf(out, "%02x", r.ptr[i]); fprintf(out, "\n"); }
    else if (cmd == "dumpt"){   /* the value of each trim in each flight mode */
      fprintf(out, "T");
      for (int f = 0; f < MAX_FLIGHT_MODES; f++) for (int i = 0; i < 4; i++) fprintf(out, " %d", getTrimValue(f, i));
      fprintf(out, "\n");
    }
    else if (cmd == "step"){   /* one step = 10 ms, as the radio: switches read, mixer, and every 100 ms the logical switch timers */
      int n; in >> n;
      for (int k = 0; k < n; k++){
        g_tmr10ms++; getSwitchesPosition(false); evalMixes(1);
        if (++ticks % 10 == 0) logicalSwitchesTimerTick();
      }
    }
    else if (cmd == "write"){   /* the model as the firmware writes it back (same writer as the radio) */
      std::string p; in >> p; FILE* f = fopen(p.c_str(), "wb");
      YamlTreeWalker tree; tree.reset(get_modeldata_nodes(), (uint8_t*)&g_model);
      tree.generate([](void* o, const char* str, size_t len) -> bool { return fwrite(str, 1, len, (FILE*)o) == len; }, f);
      fclose(f);
    }
    else if (cmd == "newmodel"){ extern void setModelDefaults(uint8_t); setModelDefaults(1); }   /* a model as the radio makes it with "Create model" */
    else if (cmd == "writeradio"){   /* radio.yml as the radio writes it: "checksum: N" (CRC16 of what follows), then the YAML */
      std::string p; in >> p; std::string body;
      g_eeGeneral.manuallyEdited = 0;
      YamlTreeWalker tree; tree.reset(get_radiodata_nodes(), (uint8_t*)&g_eeGeneral);
      tree.generate([](void* o, const char* str, size_t len) -> bool { ((std::string*)o)->append(str, len); return true; }, &body);
      uint16_t sum = crc16(0, (const uint8_t*)body.data(), body.size(), 0xFFFF);
      FILE* f = fopen(p.c_str(), "wb"); fprintf(f, "checksum: %u\r\n", (unsigned)sum); fwrite(body.data(), 1, body.size(), f); fclose(f);
    }
    else if (cmd == "crsffm"){   /* a CRSF flight mode frame (0x21) received by module 0, then the text of every text sensor of the model */
      std::string t; in >> t; uint8_t b[64] = {0}; b[0] = 0xEA; b[1] = (uint8_t)(t.size() + 3); b[2] = 0x21; memcpy(b + 3, t.c_str(), t.size() + 1);
      processCrossfireTelemetryFrame(0, b, (uint8_t)(t.size() + 5));
      fprintf(out, "T"); for (int i = 0; i < MAX_TELEMETRY_SENSORS; i++) if (g_model.telemetrySensors[i].isAvailable() && g_model.telemetrySensors[i].unit == UNIT_TEXT) fprintf(out, " %d:%.4s=%s", i, g_model.telemetrySensors[i].label, telemetryItems[i].text); fprintf(out, "\n");
    }
    else if (cmd == "sd"){ std::string p; in >> p; simuFatfsSetPaths(p.c_str(), nullptr); }   /* the folder used as the SD card */
    else if (cmd == "leds"){   /* the scripts of the special functions loaded again, every LED off, as when a model is loaded */
      for (int i = 0; i < LED_STRIP_LENGTH; i++) rgbSetLedColor(i, 0, 0, 0);
      memset(&modelFunctionsContext, 0, sizeof(modelFunctionsContext)); memset(&globalFunctionsContext, 0, sizeof(globalFunctionsContext));
      luaInitMainState(); luaInit(); LUA_LOAD_MODEL_SCRIPTS(); luaTask(false);
      fprintf(out, "T %lu\n", (unsigned long)get_tmr10ms());
    }
    else if (cmd == "led"){   /* n cycles of 50 ms: functions, then the Lua scripts; the colour of each LED after each cycle (sticks first, then the buttons) */
      int n; in >> n;
      for (int k = 0; k < n; k++){
        for (int j = 0; j < 5; j++){ g_tmr10ms++; getSwitchesPosition(false); evalMixes(1); if (++ticks % 10 == 0) logicalSwitchesTimerTick(); }
        luaTask(false);
        fprintf(out, "L");
        for (int i = 0; i < BLING_LED_STRIP_LENGTH; i++) fprintf(out, " %06x", (unsigned)rgbGetLedColor(BLING_LED_STRIP_START + i));
        fprintf(out, "\n");
      }
    }
    else if (cmd == "dump"){
      uint8_t fm = getFlightMode();
      fprintf(out, "D fm=%d ch=", fm);
      for (int c = 0; c < MAX_OUTPUT_CHANNELS; c++) fprintf(out, "%s%d", c ? "," : "", channelOutputs[c]);
      fprintf(out, " ls=");
      for (int l = 0; l < MAX_LOGICAL_SWITCHES; l++) fprintf(out, "%d", getSwitch(SWSRC_FIRST_LOGICAL_SWITCH + l) ? 1 : 0);
      fprintf(out, " gv=");
      for (int g = 0; g < MAX_GVARS; g++) fprintf(out, "%s%d", g ? "," : "", getGVarValue(g, fm));
      fprintf(out, "\n");
    }
  }
  fclose(out);
}

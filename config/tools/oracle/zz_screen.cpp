/* Whole-radio runner for the EdgeTX Switcher script (not part of EdgeTX). Runs only when SCREEN_SCEN is set: the firmware starts as in the
   simulator (all its tasks, its LVGL screens, its Lua), on the SD card folder SCREEN_SD, and plays a scenario:
   wait <ms> | sw <i> <-1|0|1> | fs <i> <0|1> | ana <i> <v> | key <n> <0|1> | trim <n> <0|1> | touch <x> <y> | up | shot <file.ppm> |
   mark <name> | cost <name>   (cost: processor time of the screens task since the last mark, microseconds per second, and pixels drawn) */
#include "gtests.h"
#include "simpgmspace.h"
#include "simulcd.h"
#include "hal/adc_driver.h"
#include "hal/switch_driver.h"
#include "lua/lua_api.h"
#include "lua/lua_states.h"
#include "os/task.h"
#include <fstream>
#include <sstream>
#include <thread>
#include <mutex>
#include <cstring>
#include <chrono>
#include <cstdlib>
#include <time.h>
#include <malloc.h>

#include "lvgl/lvgl.h"
extern task_handle_t menusTaskId;
void touchPanelDown(short x, short y); void touchPanelUp();
extern uint16_t simu_adc_hook[];
extern "C" { extern uint64_t oraclePixels; extern uint64_t oracleFlush; }

void lcdFlushed();
static uint16_t snap[LCD_W * LCD_H]; static std::mutex snapM; static bool pumping = true;
/* what the host of the simulator does: takes each finished picture, then lets the firmware draw the next one */
static void pump(){ while (pumping){ if (simuLcdRefresh){ { std::lock_guard<std::mutex> g(snapM); if (simuLcdBuf) memcpy(snap, simuLcdBuf, sizeof(snap)); } simuLcdRefresh = false; lcdFlushed(); } std::this_thread::sleep_for(std::chrono::microseconds(500)); } }

static double cpuOf(task_handle_t& t){ clockid_t c; if (pthread_getcpuclockid(t._thread_handle->native_handle(), &c)) return 0; timespec s; clock_gettime(c, &s); return s.tv_sec * 1e6 + s.tv_nsec / 1e3; }

TEST(Screen, Run)
{
  const char* scen = getenv("SCREEN_SCEN"); if (!scen) return;
  const char* sd = getenv("SCREEN_SD"); std::ifstream in(scen); FILE* out = fopen(getenv("SCREEN_OUT") ? getenv("SCREEN_OUT") : "/dev/stdout", "w");
  simuInit(); std::thread(pump).detach(); simuStart(false, sd, sd);
  std::string cmd; double t0 = 0; uint64_t p0 = 0, f0 = 0; auto w0 = std::chrono::steady_clock::now();
  while (in >> cmd){
    if (cmd == "wait"){ int ms; in >> ms; std::this_thread::sleep_for(std::chrono::milliseconds(ms)); }
    else if (cmd == "ana"){ extern int16_t test_anas[32]; extern bool test_anas_on; int i, v; in >> i >> v; test_anas_on = true; const CalibData & c = g_eeGeneral.calib[i]; test_anas[i] = (c.mid + (v < 0 ? v * c.spanNeg : v * c.spanPos) / 1024) * 2; }
    else if (cmd == "sw"){ int i, v; in >> i >> v; simuSetSwitch(i, v); }
    else if (cmd == "press"){ int i; in >> i; simuSetSwitch(switchGetMaxAllSwitches() - NUM_FUNCTIONS_SWITCHES + i - 1, 1); std::this_thread::sleep_for(std::chrono::milliseconds(160)); simuSetSwitch(switchGetMaxAllSwitches() - NUM_FUNCTIONS_SWITCHES + i - 1, -1); }
    else if (cmd == "lua"){ std::string l; std::getline(in, l); fprintf(out, "lua %d\n", (int)luaL_dostring(lsWidgets, l.c_str())); }
    else if (cmd == "key"){ int i, v; in >> i >> v; simuSetKey(i, v); }
    else if (cmd == "trim"){ int i, v; in >> i >> v; simuSetTrim(i, v); }
    else if (cmd == "touch"){ int x, y; in >> x >> y; touchPanelDown(x, y); }
    else if (cmd == "up") touchPanelUp();
    else if (cmd == "hit"){ int x, y; in >> x >> y; lv_point_t p = {(lv_coord_t)x, (lv_coord_t)y}; for (lv_obj_t* o = lv_indev_search_obj(lv_scr_act(), &p); o; o = lv_obj_get_parent(o)) fprintf(out, "hit %p flags=%x x=%d y=%d w=%d h=%d kids=%d\n", (void*)o, (unsigned)o->flags, o->coords.x1, o->coords.y1, lv_obj_get_width(o), lv_obj_get_height(o), (int)lv_obj_get_child_cnt(o)); fflush(out); }
    else if (cmd == "shot"){ std::string f; in >> f; FILE* q = fopen(f.c_str(), "wb"); fprintf(q, "P6\n%d %d\n255\n", LCD_W, LCD_H); std::lock_guard<std::mutex> g(snapM); const uint16_t* b = snap; for (int i = 0; i < LCD_W * LCD_H; i++){ uint16_t c = b[i]; uint8_t p[3] = {(uint8_t)((c >> 11) * 255 / 31), (uint8_t)(((c >> 5) & 63) * 255 / 63), (uint8_t)((c & 31) * 255 / 31)}; fwrite(p, 1, 3, q); } fclose(q); }
    else if (cmd == "mark"){ t0 = cpuOf(menusTaskId); p0 = oraclePixels; f0 = oracleFlush; w0 = std::chrono::steady_clock::now(); }
    else if (cmd == "cost"){ std::string n; in >> n; double s = std::chrono::duration<double>(std::chrono::steady_clock::now() - w0).count();
      fprintf(out, "%s cpu=%.0f us/s pixels=%.0f /s flush=%.1f /s lua=%d %% heap=%zu\n", n.c_str(), (cpuOf(menusTaskId) - t0) / s, (oraclePixels - p0) / s, (oracleFlush - f0) / s, instructionsPercent, (size_t)mallinfo2().uordblks); fflush(out); }
    else if (cmd == "mem"){ std::string n; in >> n; fprintf(out, "%s luaScripts=%u luaWidgets=%u heap=%zu\n", n.c_str(), (unsigned)luaGetMemUsed(lsScripts), (unsigned)luaGetMemUsed(lsWidgets), (size_t)mallinfo2().uordblks); fflush(out); }
  }
  fclose(out); _exit(0);
}

# Firmware reference for the simulation engine

`config/src/modelsim.js` computes a model's mixer (inputs, logical switches, flight modes, global variables, mixer lines, outputs, Override and Adjust GV functions) as EdgeTX 2.12 does. These tools check it against the firmware itself, compiled natively from the EdgeTX sources: the same scenarios are played by both, and every state must be identical (32 outputs, 64 logical switches, flight mode, 15 global variables).

- `zz_oracle.cpp`: a scenario runner added to the firmware's own test program (`radio/src/tests/`). It reads `RADIO/radio.yml` and a model with the firmware's YAML reader, then plays a scenario with `evalMixes()`. One step is 10 ms; every 10th step runs `logicalSwitchesTimerTick()`, as on the radio.
- `models.js`: writes the test models `config/test/fixtures/sim_*.yml`, which together use every function the engine computes.
- `compare.js`: random scenarios, firmware and engine side by side, first differences shown.
- `edits.js`: checks the model editor (`config/src/modeledit.js`): 1400 seeded logical switch changes covering every choice it offers, 1050 changes of whole sections (a channel's mixes, an input's lines and name, outputs, curves and their pool of points, flight modes, global variables) and 400 changes of special functions (every type the radio offers in a model, each parameter at its limits, enabled or not, every repeat); each change runs in its own firmware process, so nothing is left over from another model; the firmware reads each changed model and writes it back with the radio's own writer (the `write` command), and both files must be identical to the byte; a short scenario is played with each changed model. Recorded into `config/test/fixtures/edit_reference.json.gz`, replayed by the `modeledit` test suite.
- `settings.js`: checks the settings changed one by one (0.11.0): 1400 model changes and 300 of start-up positions, names and picture (timers, model settings, trainer, RF alerts, modules and ELRS arming, failsafe positions, telemetry sensors renamed or deleted, several at once) and 600 changes of `radio.yml` (general radio settings, radio trainer); the firmware reads each file and writes it back (`write`, and `writeradio` which writes `radio.yml` with its checksum as the radio does): identical to the byte. Recorded into `config/test/fixtures/settings_reference.json.gz`, replayed by the `settings` test suite.
- Command `crsffm <text>` of `zz_oracle.cpp`: a CRSF flight mode frame (0x21) goes through the firmware's own telemetry code; the text received by each text sensor of the model is printed. Used to check the `FM` sensor that `config/src/model.js` adds (the model is then written back by the firmware, identical).
- Command `newmodel` of `zz_oracle.cpp`: the new model the firmware makes, written by its own YAML writer, into `config/test/fixtures/newmodel_fw.yml`; `test/newmodel.js` compares it with the base model of the editor (`config/src/newmodel.js`).
- `links.js`: checks the links between buttons and channels (`config/src/links.js`): seeded buttons files and models, every control linked, each state applied as the script does; the channel sent by the firmware must be the value asked in the editor.
- `wires.js`: checks “Connect a button to a need” (`config/src/wires.js`): seeded links flown at random, also with very short moves; the 32 channels of the firmware must be those of the engine; then the arming, at every phase of the 0.1 s clock: never by itself when the throttle comes down, when the switch is flicked, nor at start-up.
- `leds.js`: records the colour of each LED around the sticks, cycle by cycle, computed by the firmware's own Lua engine for the 21 LED scripts of the EdgeTX SD card and three scripts written for the test (commands `sd`, `leds` and `led` of `zz_oracle.cpp`), into `led_reference.json.gz`, replayed by the `led` suite.
- `zz_screen.cpp`: the whole firmware as in the simulator (tasks, LVGL screens, Lua) on an SD card folder, driven by a scenario (switches, sticks, pots, keys, touch, waits), with pictures of the screen, the processor time of the screens task and the pixels drawn. It needs `reference_build.patch` (sticks of the test program, sounds asked for, pixels drawn; reference build only).
- `lua_api/record.py`: what the firmware gives to a function script, recorded in `luaapi_reference.json.gz`: every source and every position of switch by number and by name, the whole model as `model.get…` gives it (on the TinyWhoop and on a model that uses almost everything), the answers to 209 good and bad calls, and the announcements of a script over 155 gestures, and the outputs of mix scripts with the custom scripts menu on and off. `test/luaapi.js` asks the same of the editor (`src/luafn.js`, `src/luamdl.js`).
- `beeps.js`: compares, then records in `beep_reference.json.gz`, every tone the firmware asks for (`AudioQueue::playTone`) and the value of the three timers, over random models (timers of every mode, Play Sound, Reset, Set Timer, mix warnings, centre beeps, trims) and random controls; commands `syncb`, `resetb`, `stepb` and `dumpb` of `zz_oracle.cpp`. Add `check` as 6th argument to compare only.
- `usb.js`: flies the models of `config/test/usbcases.js` with the firmware and records what the radio sends in “USB Joystick (HID)” mode, byte by byte (`usbReport()` of `usb_joystick.cpp`; commands `chans` and `usb` of `zz_oracle.cpp`), after checking that the engine gives the same reports; into `usb_reference.json.gz`, replayed by the `follow` suite.
- `record.js`: records firmware results into `config/test/fixtures/sim_reference.json.gz`; with `lua` as 4th argument, scenarios that also call what the EdgeTX Switcher script calls (`setStickySwitch`, `model.setGlobalVariable`, commands `sticky` and `gvset` of `zz_oracle.cpp`) into `lua_reference.json.gz`. The `modelsim` test suite replays them on every run (GitHub included), without the firmware build.

## Build the firmware reference (Linux)

```sh
git clone --depth 1 --branch v2.12.5 --recurse-submodules --shallow-submodules https://github.com/EdgeTX/edgetx.git
pip install clang==18.1.8          # Python bindings matching the system libclang (libclang.so must exist, e.g. libclang-dev)
cp config/tools/oracle/zz_oracle.cpp config/tools/oracle/zz_screen.cpp edgetx/radio/src/tests/
patch -d edgetx -p1 < config/tools/oracle/reference_build.patch
mkdir edgetx/build && cd edgetx/build
cmake -G Ninja -DPCB=TX15 -DCMAKE_BUILD_TYPE=Debug -DDISABLE_COMPANION=YES ..
ninja native-configure && ninja -C native gtests-radio
cd ../..
```

## Compare and record

```sh
node config/tools/oracle/models.js
python3 config/tools/oracle/lua_api/record.py edgetx/build/native/gtests-radio /tmp/lua_api
node config/tools/oracle/compare.js edgetx/build/native/gtests-radio config/test/fixtures/sim_logic.yml config/test/fixtures/radio_20261213.yml 100 1 100
node config/tools/oracle/record.js edgetx/build/native/gtests-radio
node config/tools/oracle/record.js edgetx/build/native/gtests-radio 4 70 lua
node config/tools/oracle/edits.js edgetx/build/native/gtests-radio 1400 1050 400
node config/tools/oracle/settings.js edgetx/build/native/gtests-radio 1400 600 300
node config/tools/oracle/links.js edgetx/build/native/gtests-radio 60
node config/tools/oracle/wires.js edgetx/build/native/gtests-radio 120
node config/tools/oracle/leds.js edgetx/build/native/gtests-radio 60
node config/tools/oracle/beeps.js edgetx/build/native/gtests-radio 3 45
node config/tools/oracle/usb.js edgetx/build/native/gtests-radio
```

A new EdgeTX version: build it, run `compare.js` on every model and radio of the fixtures, fix the engine until everything is identical, then `record.js` and `edits.js`.

# Development

## Repository layout

| Folder | Content |
| --- | --- |
| `widget/` | **EdgeTX Switcher**, the radio script (technical name SwPage). `sd/` = the SD card tree (engine `SCRIPTS/FUNCTIONS/swpage.lua`, library `SCRIPTS/SWPAGE/swlib.lua`, messages `SCRIPTS/SWPAGE/LANG/<code>/`, widgets `WIDGETS/SwPage/`, `WIDGETS/SwPgNum/`). `docs/` = manuals of both tools (`<LANG>/MANUAL.md`, `<LANG>/EDITOR.md`). `test/` = test bench simulating the radio. `tools/` = generators (languages, examples). `lvsim/` = the EdgeTX 2.12.5 LVGL drawing code compiled for Linux (pixel-exact screen rendering). Details (French): `widget/README_ATELIER.md`. |
| `config/` | **EdgeTX Switcher Config**, the editor: one HTML file built from `src/` by `build.py`. `reference/swpage/` = the radio script the editor embeds and installs. `test/` = unit tests (Node), real `swlib.lua` run through Lua, interface tests in Chromium (Playwright) with a fake SD card. `tools/app_template/` = launchers of the offline app. Details (French): `config/README_ATELIER.md`. |
| `tools/` | Repository checks (`check_repo.py`). |
| `.github/` | Issue forms, pull request template, workflows. |

## Requirements

Linux or macOS (Windows through WSL), Python 3.10+, Node 18+, git.

```
pip install -r requirements-dev.txt
python3 -m playwright install chromium      # browser for the interface tests (if Chrome is not installed)
sh widget/tools/get_edgetx.sh               # EdgeTX 2.12.5 fonts and translation tables, ~30 MB, once
```

## Tests

```
python3 tools/check_repo.py    # versions, embedded script copy, addresses, no network calls (seconds)
sh widget/run_tests.sh         # radio script: 13 suites, ~1.4 million checks (a few minutes)
sh config/run_tests.sh         # editor: every suite of config/test/suites.txt (about an hour)
sh config/run_tests.sh 3/12    # the third share of twelve
```

The same tests run on GitHub for every push and pull request (`.github/workflows/tests.yml`). A suite skipped for a missing tool counts as a failure on GitHub. There the suites of the editor are shared out between twelve machines working side by side; `python3 config/tools/suites.py check` makes sure that none is left out: a new test file, or a new part of a divided one, must be added to `config/test/suites.txt`.

## Changing the radio script

1. Change `widget/sd/…`, add tests in `widget/test/`, run `sh widget/run_tests.sh`.
2. Bring the editor in line: same change in `config/src/core.js` / `config/src/radio.js` (`config/test/widget_lua.py` compares the verdicts of both).
3. New version number `X.Y.Z`: `M.VERSION` in `swlib.lua`, title of `widget/paquet/README.md`, `FORMAT` in `config/src/core.js`, header of `config/src/radio.js`, the “Version” lines and history of the manuals.
4. Copy it into the editor: `sh widget/make_package.sh X.Y.Z /tmp/pk && sh config/tools/sync_widget.sh /tmp/pk/EdgeTX-Switcher_vX.Y.Z.zip`.
5. Run all tests and `python3 tools/check_repo.py`.

## Changing the editor

Change `config/src/`, run `sh config/run_tests.sh`. The version is in `config/VERSION` and in the “Version” lines of `widget/docs/*/EDITOR.md`. Manual screenshots: `python3 config/tools/docshots.py widget/docs`.

## Version numbers

Both tools have their own number. The last digit goes up for an ordinary change; the middle one for a large change. A published version is never rebuilt with the same number.

## Releases

Done by the maintainer from the Actions tab: workflow **Prepare a release** makes sure every test has passed on this very commit (the **Tests** run of the push counts, and is waited for; without one, they are run), builds `EdgeTX-Switcher_vX.Y.Z.zip` and `EdgeTX-Switcher-Config-App_vA.B.C.zip`, and creates a draft release with the notes of `RELEASE_NOTES.md`. Publishing the draft updates the editor page https://edgetx-switcher.github.io/ (workflow **Publish the editor page**).

## Simulation engine and firmware reference

The Model view's live test uses `config/src/modelsim.js`, a port of the EdgeTX 2.12 mixer. It is checked against the firmware compiled natively from the EdgeTX sources: see `config/tools/oracle/README.md`. The `modelsim` suite replays recorded firmware results (`config/test/fixtures/sim_reference.json.gz`) on every run.

The logical switch editor (`config/src/modeledit.js`) is checked the same way: the firmware reads each model changed by the editor and writes it back with the radio's own writer, which must give the same bytes (`tools/oracle/edits.js`). The `modeledit` suite replays the 2450 recorded changes (logical switches, and whole sections: mixes, inputs, outputs, curves, flight modes, global variables) (`config/test/fixtures/edit_reference.json.gz`) on every run. Any new choice offered by the editor must be added to `edits.js` and checked with the firmware before it is released.

The Buttons page and the Model page test one radio: `config/src/tester.js` holds the only simulator, the forced channels and the search for the switches that give a value to a channel; `config/src/app.js` plays the cycle of the radio script on it and tells both pages. A page never keeps a test state of its own. The `tester` suite checks it on random models, `ui35` in the browser, in both directions.

The beeps: `config/src/modelsim.js` notes every tone the firmware would ask for (trims, sticks at the centre, mix warnings, timers, Play Sound), `config/src/beep.js` turns them into sine waves and flashes of the loudspeaker, and `config/tools/oracle/beeps.js` compares the tones and the timers with the firmware (`beep` suite).

The real radio driving the test: `config/src/follow.js` reads the USB joystick of the radio as each browser gives it (`pad()`) and finds the sticks, switches and buttons that give the channels received (`create()`); `config/src/app.js` (`USB`) ties it to the shared test. `config/tools/oracle/usb.js` records the USB reports computed by the firmware, `config/test/usbpad.js` turns them into what Chrome gives on Windows and on Android (from the sources of Chromium, Android and Linux), the `follow` suite makes the editor follow them, and `ui39` plays one editor as the radio of another. A search never runs longer than 10 ms at a time and never touches the test under way. `learn()` works out what the radio tells of each control of the model, which the Model page and **Details** say in words. `ui40` moves every control one by one with the screen shown, then breaks each part of the test on purpose and clicks at random: an error is written in the journal and never stops the test (`safe()` in `app.js`). The `names` suite checks that every name used in the editor is defined.

The LEDs around the sticks: `config/src/led.js` runs the Lua scripts of the special functions as the firmware does (one Lua state, a cycle every 50 ms), `config/src/ring.js` draws them, and `config/tools/oracle/leds.js` records the colours computed by the firmware, which the `led` suite replays. The scripts and the Lua engine are in `config/third_party/`; run `python3 config/tools/make_leds.py` after changing them.

“Connect a button to a need”: `config/src/wires.js` holds the catalogue of needs (texts, safeties, names in each flight controller), `compile()` turns a link into ordinary EdgeTX settings, `read()` finds the links of a model again (a link is one only when `compile()` gives back exactly what the model holds), `explain()` says what any other setting means, part by part, `retouch()` changes one part where it is written and leaves the rest to the letter. `config/src/wireui.js` draws the part, `config/src/radioart.js` the radios (places measured on front views, no brand name nor logo), `config/src/wireprint.js` the printed sheets, `config/src/pdf.js` the vector PDF that they are saved in (same drawing calls as a canvas; its font is written by `config/tools/make_pdffont.py`). To add a need, add a line to `NEEDS`: the tests try it with every control. The `wires` suite flies seeded links on the engine, `config/tools/oracle/wires.js` compares them with the firmware, `retouch` changes settings made by hand one part at a time, `ui41` and `ui43` use the screen. To add a radio, add its places to `LAY` in `radioart.js` and its controls to `config/test/fixtures/hw_controls.json`.

The links between buttons and channels (`config/src/links.js`) are computed with the same engine and checked with `config/tools/oracle/links.js`: the channel sent by the firmware must be the value asked in the editor, for each state of each control.

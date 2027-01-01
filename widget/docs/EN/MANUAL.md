# EdgeTX Switcher — User manual

Version 0.7.5

![The six buttons of the radio and their page on the screen](../img/radio.png)

**EdgeTX Switcher gives several lives to the six lit buttons SW1 to SW6 of your radio.** Each page of the screen gives them a new set of functions: flight modes, throttle limiter, drone LEDs, beeps… The button LEDs take the colours of the page on display, and a table at the bottom of the screen shows the state of the model at a glance.

**Contents**

1. [At a glance](#at-a-glance)
2. [Installing on the radio](#installing-on-the-radio)
3. [The screen](#the-screen)
4. [The buttons](#the-buttons)
5. [Turning pages](#turning-pages)
6. [The Footer menu](#the-footer-menu)
7. [In-flight lock](#in-flight-lock)
8. [Confirmation by telemetry](#confirmation-by-telemetry)
9. [Touch mode](#touch-mode)
10. [Radios with a 6-position selector](#radios-with-a-6-position-selector)
11. [Setting up](#setting-up)
12. [Settings file reference](#settings-file-reference)
13. [Messages and troubleshooting](#messages-and-troubleshooting)
14. [Safety](#safety)
15. [Compatible radios](#compatible-radios)
16. [Glossary](#glossary)
17. [Reporting a problem](#reporting-a-problem)
18. [Version history](#version-history)
19. [Annex: installing by hand](#annex-installing-by-hand)

## At a glance

| | |
| --- | --- |
| 📄 **Up to 15 pages** | Each page gives the six buttons SW1 to SW6 a new role. |
| 💡 **LEDs that speak** | Each button lights up in the colour of its function, page by page. |
| 🔊 **Voice announcements** | The radio announces the setting you choose and the page number. |
| 📊 **A status table** | The bottom of the screen shows the state of important channels in plain words: armed, flight mode, video power… |
| ⬅️➡️ **The Footer menu** | An extra row of buttons, always the same, called up by holding a switch. Among other things, it turns the pages. |
| 🔒 **In-flight lock** | Once the drone is armed, the buttons and the touch screen can be locked. |
| 👆 **Touch mode** | As an option, the buttons can also be touched on the screen; the top bar and the trims are drawn again. |
| 🎛️ **The 6-position selector** | On the TX16S MK II, T16 and T18, its six positions replace SW1 to SW6. |
| ✏️ **A visual editor** | Everything is set up from a computer or a phone, while seeing the radio screen. The editor can also install the script and complete the EdgeTX model on the SD card. |

EdgeTX Switcher is free and open source. It works on colour-screen radios running EdgeTX 2.12 or newer, fitted with the function buttons SW1 to SW6 or a 6-position selector. It was designed on the RadioMaster TX15 and TX15 MAX.

> **What it does not do.** EdgeTX Switcher does not fly the drone directly: it drives logical switches and global variables of your model. Your model then uses them in its mixes, flight modes or special functions.

## Installing on the radio

The editor does the whole installation itself: there is nothing to set on the radio. Installation is done once per model.

> ⚠️ **Before you start**: back up your model, remove the propellers for every test and check that the radio runs EdgeTX 2.12 or newer.

1. Open **https://edgetx-switcher.github.io/** in Chrome or Edge, on a computer or an Android phone, and [install the editor](EDITOR.md#installing-the-editor).
2. Plug the radio in by USB (**USB Storage** mode), touch **New project** and choose the radio: the editor copies its files to your device.
3. Open your project in EdgeTX Switcher Config, prepare your buttons, then choose **Save · Export > Save**.
4. The first time, choose where to put EdgeTX Switcher **on the radio** (see the picture), then confirm.
5. Plug the radio in by USB (**USB Storage** mode), then **Save · Export > Export a copy to…** and choose the radio. The editor reads its settings first: if something prevents the installation, it says what to change and writes nothing.
6. At the end of the copy, the editor says which screen of the radio has your buttons. Eject the radio, unplug it, swipe to that screen, then go on with [Check](#-check).

The editor copies the files, sets the buttons SW1 to SW6 and the logical switches, starts the engine, adds the screen of the buttons and the indicators, and frees the trims you use.

![The “On the radio” part of the window: the screen of the buttons and the top bar](img/install_editor.png)

- **Screen of the buttons**: touch the number you want. It is added after your screens, unless you choose another number. Your screens keep their content; those that follow move one number up.
- **Top bar**: the page indicator and the AUDIO ON / OFF indicator take one place each. If there is not enough room, the window says how many places are needed and how many are free: touch an item of the bar to remove it, or untick an indicator.

You do not want to use the editor? See [Annex: installing by hand](#annex-installing-by-hand).

### ✅ Check

1. Restart the radio: the table appears and the top bar shows “1/5” with the supplied example.
2. Hold SF and press SW6: the page changes, with its texts and LEDs.
3. Press each button: its cell and LED change, and the outputs follow.
4. Turn the radio off and on again: the buttons take back their state.

### If a message shows in place of the buttons

Nothing is broken: the message says what is left to do. It appears when a step is missing in an installation by hand, when a setting was changed later on the radio, or when the copy was interrupted. With the editor, export to the radio again: it puts back what is missing. Without the editor, follow this table.

![Two messages: the screen to set, and the engine not started](img/install_check.png)

| You see | Why | Do |
| --- | --- | --- |
| “This screen needs a setting” | The flight mode, the sliders or the trims are still shown, or the layout has several frames. | Step ⑤, points **5** and **6**. |
| “EdgeTX Switcher is not started”, “-/-” or “AUDIO -” in the bar | The special function is missing or not enabled. This is normal before step ④. | Step ④. If it is already done, restart the radio. |
| “EdgeTX Switcher is stopped: to be fixed” and “File missing” | The model has no file yet, or the file does not have the name of the model. | Step ①. |
| “EdgeTX Switcher is stopped: to be fixed” and a line number, “ERR” in the bar | A line of the file is wrong. | Fix that line, or open the file in the editor: it shows the line. |
| A warning that names SW1 to SW6 at start-up | The radio still checks the position of the buttons. | Step ②, **Pre-start Checks**. |
| No button at all | You are on another screen. | Swipe to the screen of the buttons (or PAGE key). |

## The screen

EdgeTX Switcher fills a whole screen of the radio. At the top, the buttons of the page; at the bottom, the status table.

![The EdgeTX Switcher screen, numbered items](../img/screen.png)

| | Item | What it shows |
| --- | --- | --- |
| ① | **Page indicator** | The page on display and the number of pages: “3/5”. It stays visible in the top bar, on every screen of the radio. |
| ② | **Group indicator** | The number of the active button of the group, on a background of its colour. |
| ③ | **Active button** | Its cell is framed or filled with its colour. |
| ④ | **Group on two rows** | The dotted edge shows that the group continues on the next row. |
| ⑤ | **Single button** | A cell rounded on both sides, set apart from its neighbours. |
| ⑥ | **Status table** | The state of important channels, the same on every page. A coloured frame or background flags a state to watch. As an option, a tick or a cross tells whether the drone [confirms this state](#confirmation-by-telemetry). |

On the radio, the six buttons are numbered 1 to 6: they are the EdgeTX buttons SW1 to SW6.

On the screen, the buttons sit on two rows: SW1 to SW3 at the top, SW4 to SW6 below. Each page can choose another layout, up to six buttons on a single row.

**Reading the shape of the cells.** The buttons of a group are joined: the group starts with a rounded edge, its buttons are separated by dotted lines and it ends with a rounded edge. A single button is rounded on both sides.

## The buttons

### Three ways to react

Each button belongs to a group or stands alone. What a press does depends on it.

| Type | A press | A new press on the active button |
| --- | --- | --- |
| 🔘 **RADIO group** | The button turns on, the previous one turns off. One button is always on. | Nothing changes, the announcement is repeated. |
| 🔲 **EXCLUSIVE group** | The button turns on, the previous one turns off. | The button turns off: no button of the group is on any more. |
| ⏻ **Single button** | The button turns on. | The button turns off. |

A RADIO group suits a setting with several positions, such as a throttle limiter at 20, 60 or 100 %. A single button suits an on/off function, such as the drone beeps.

![Three ways to share the six buttons into groups](img/groups.png)

A group joins 2 to 6 buttons that follow each other. Outputs and LEDs react at once. Two buttons pressed together are both taken into account.

### The LEDs

The LEDs always show the page on display.

| The button is… | Its LED |
| --- | --- |
| on | takes its “ON” colour |
| off | takes its “OFF” colour, or the resting colour of the radio |
| unused on this page | stays dark |

### The announcements

On each press, the radio announces the chosen setting after a short delay. When you move quickly from one button to another within a group, only the last one is announced. A switch of the radio can mute all announcements.

### Turning pages changes nothing

Each page keeps its settings, whether it is on display or not. If the throttle limiter is at 60 % on page 1, going to page 4 to set the volume leaves it at 60 %.

### At power-on

The buttons take back the state they had at power-off. Page 1 is shown. A button with no memory starts from its default state.

## Turning pages

The simplest way is to use the arrows of the Footer menu:

1. **Hold the SF switch** down. The Footer menu appears at the bottom of the screen.
2. **Press SW6** ➡️ for the next page, or **SW1** ⬅️ for the previous page.
3. **Release SF.** The buttons drive the page on display again.

Pages loop: after the last one comes the first. The page indicator follows, the LEDs take the colours of the new page at once and the radio announces its number.

> 💡 **Other controls can turn the pages**, instead of the arrows or as well: a trim, a momentary switch or a logical switch, up to six in each direction. You choose them with the `PAGE_PREV` and `PAGE_NEXT` parameters (see the reference). Turning pages works from any screen of the radio. No trim is used unless chosen: a trim chosen here no longer trims its stick. On a plane, a glider or a helicopter, keep the arrows of the Footer menu instead.

## The Footer menu

The Footer menu is an extra row of buttons, the same on every page. It works like the Shift key of a keyboard: it stays on screen **as long as you hold its switch**, and disappears as soon as you release it.

![The Footer menu shown at the bottom of the screen](img/footer.png)

While it is shown:

- it takes the place of the status table, at the bottom of the screen;
- the buttons of the page stay visible at the top, unchanged;
- SW1 to SW6 drive the buttons of the menu, and their LEDs take its colours.

### The menu supplied

| Button | Pictogram | Role |
| --- | --- | --- |
| SW1 | ⬅️ | Previous page. |
| SW4 | ⚙️ | Free for your own settings. |
| SW5 | 🔒 | Padlock of the in-flight lock. |
| SW6 | ➡️ | Next page. |

In the supplied file, the menu appears with the **SF** switch held down, or with the vertical trims T2 and T3 pushed in either direction. You can choose other controls, up to six: they must return to rest on their own when released (momentary switch, trim or logical switch).

### Two kinds of buttons

- **MOMENTARY button**: each press gives a short pulse, then the button releases on its own. At rest, its cell is dotted. The arrows are MOMENTARY buttons.
- **Single button**: each press turns it on or off, and its state is kept when the menu disappears. The padlock is a single button.

### Alarms stay visible

A status cell that blinks, such as “ARMED”, stays visible over the Footer menu, in its usual place. You never miss an alert.

## In-flight lock

In flight, an accidental press on a button can change a setting. The lock prevents it.

![The radio locked during the flight](img/lock.png)

### How it works

The radio locks when **the drone is armed** and **the padlock is closed** 🔒. The padlock closes at every power-on.

While locked:

- SW1 to SW6 have no effect, on the pages as in the Footer menu;
- the touch screen is disabled; in touch mode, the widget stays in full screen but no longer reacts to touches or keys;
- the word **LOCKED** is shown in red in the middle of the screen;
- the trims chosen in `PAGE_PREV`, `PAGE_NEXT` and for the Footer menu no longer have any effect: the other trims, those used for flying, stay with EdgeTX;
- the other controls of `PAGE_PREV` and `PAGE_NEXT` (momentary switch, logical switch) still turn the pages, and the Footer menu switch still shows it.

**Disarming always unlocks everything.** The padlock stays closed: it will lock again at the next arming.

### Flying without the lock

Before arming, hold SF and press **SW5**: the padlock opens 🔓. The padlock cannot be opened in flight, since the buttons are locked.

> ℹ️ The SYS, MDL, TELE, PAGE and RTN keys and the roller cannot be locked by EdgeTX Switcher. EdgeTX has its own lock: in **Radio Setup**, turn on **Key lock (SYS+MDL hold)**, then hold SYS and MDL together to lock or unlock.

## Confirmation by telemetry

The status table shows what the radio **asks for**. With telemetry, it can also show whether the drone has **done** it: arming, for example, can be refused by the flight controller although the switch of the radio is in position.

![Two status tables: arming confirmed, arming not confirmed](img/telemetry.png)

| Sign | Meaning | Sound |
| --- | --- | --- |
| Green tick | The drone confirms the requested state. | None. |
| Red cross | The drone has not confirmed it after the delay (3 seconds by default). | One announcement, once: “Telemetry failure”, or your own. |
| No sign | Nothing is checked: waiting for the answer, drone off, or a state the drone says nothing about. | None. |

A channel without a cell in the status table can be checked too: the announcement is then the only sign.

### What the drone can confirm

The answer comes from a **telemetry sensor** of the model. The `FM` sensor (flight mode), sent by Betaflight and INAV through an ELRS or Crossfire receiver, is enough for the main points:

| State | Confirmed by `FM` |
| --- | --- |
| Arming | Yes. |
| Angle, Horizon and Acro flight modes | Yes. |
| Airmode | In Acro only: in Angle and Horizon, the drone says nothing about it. |
| Turtle mode, buzzer, power, PIT mode | Not with Betaflight. |

### What is needed

1. **On the drone**: telemetry enabled. In Betaflight, it is the **Telemetry** feature of the Configuration tab.
2. **On the radio**: the `FM` sensor in **Model > Telemetry**. The editor adds it to the model; without the editor, start the sensor discovery with the drone on.
3. **With ELRS**: a sufficient **Telem Ratio** setting, for example 1:8 or 1:16. The lower it is, the later the answer comes: lengthen the delay accordingly. The **Race** setting stops telemetry once armed: arming could never be confirmed.
4. **In the file**: the [`[TELEMETRY]`](#telemetry-confirmation-by-telemetry) section, written by the editor or by hand.

The sensor has at least 10 seconds to give its first value after the link comes up: switching the drone on does not trigger an announcement. A lost link clears the signs without an announcement: EdgeTX already reports it. Failure announcements follow the `MUTE` switch.

> ⚠️ A green tick says that the flight controller reports this state. It does not replace the check before flying.

## Touch mode

As an option, the buttons of the page can also be touched on the screen. Touch mode is set per model with `TOUCH = ON`. It needs a radio with a touch screen: TX15, TX16S, T18…

![Touch mode: the usual screen, then touch on](img/touch_normal.png)

### How it works

EdgeTX passes touches to a widget only when it fills the screen in full-screen mode. EdgeTX Switcher therefore uses the **App mode** layout of EdgeTX: the widget is alone on the view and draws the top bar itself and, if you wish, the trims.

- **Without any gesture**, the screen looks like the usual screen and the buttons SW1 to SW6 work normally. At the first display, the message “Long press: touch” reminds you of it.
- **A long press on the screen (about 1 second)** turns touch on. A yellow folded corner appears in the page number cell.
- **Holding RTN** turns touch off. SYS, MDL and TELE turn it off too: the radio answers from the next press.

![Touch on: yellow folded corner, touched cell framed](img/touch_active.png)

| Gesture or key | Effect |
| --- | --- |
| Touch a cell | Press on this button. The cell is framed at the contact; the action takes place on release, with a short vibration. |
| Slide the finger to the left / to the right | Next page / previous page. |
| PAGE >, PAGE <, roller | Next or previous page. |
| SYS, MDL, TELE, holding RTN | Leaves touch mode. |

The gesture must be made again after each change of view and each restart: EdgeTX does not remember full-screen mode.

**During the in-flight lock**, the widget stays in full screen but no longer reacts to anything: neither touches nor keys. The yellow corner disappears.

### The top bar

EdgeTX Switcher draws the top bar at the same places and sizes as EdgeTX does. The small EdgeTX button, top left, stays visible. The zones are chosen in the `[TOPBAR]` section, or in the editor, which can take over the real top bar of the model.

| Zone | What it shows |
| --- | --- |
| `PAGE` | The page number, and the folded corner when touch is on. |
| `TIME` | The time and date of the radio. |
| `RADIO` | The reception bars and the battery of the radio. |
| `VALUE` | An EdgeTX value: voltage, telemetry (RSSI, LQ, RxBt…), channel. |
| `TIMER` | A timer of the model, 1 to 3. |
| `TEXT` | A fixed text, in the chosen colour. |
| `SWITCH` | The state of a switch: a text and a colour for ON, a text and a colour for OFF. |

The width of a zone is counted in units of the EdgeTX top bar: the bar has 6 on a 480 px wide screen, 5 on 320 px and 7 on 800 px.

### The trims

With `TRIMS = ON`, the four trims are drawn at their usual place, from the values of the model. The content is then a little smaller.

### Installing touch mode

Instead of step ⑤ of the installation:

1. Touch the EdgeTX logo, then **UI Setup**, the **+** tab and **Add Screen**.
2. **Layout**: choose **App mode**.
3. Place the **SwPage** widget in the single zone. The SwPgNum and SwAudio widgets are not needed: the `PAGE` and `SWITCH` zones replace them.
4. In the file, set `TOUCH = ON`, and `TRIMS = ON` to see the trims, then restart the radio.

## Radios with a 6-position selector

> ⚠️ **Experimental**: this mode has not been tried on a real radio yet. Run a full test on the ground, props off, before flying, and report what goes wrong.

The RadioMaster TX16S MK II and MK I, Jumper T16 and T18 have no buttons SW1 to SW6 but a 6-position selector: six lit keys, only one pressed at a time. With `SIXPOS = 6POS`, its six positions become the buttons.

- **Moving to a new position is pressing that button.** The position at power-on is not a press: each page keeps its remembered state.
- **Only one RADIO group per page**, gathering all its buttons: only one position is lit at a time. No single button, no EXCLUSIVE group, no Footer menu, no padlock.
- **The LEDs are handled by the radio**: they show the position of the selector, not the colours of the pages.
- **Pages are turned** with the controls chosen in `PAGE_PREV` and `PAGE_NEXT`: a momentary switch (SH on the TX16S) or trims.

**After a page change**, the selector is already on a position. To choose the button of that position, go through another position first, or use one of these aids:

- a **yellow marker**, in the corner of the cell, shows the position of the selector when it is not the active button;
- the switch **`SIXPOS_APPLY`**, for example `SH_` (momentary on the TX16S), applies the current position to the page;
- in **touch mode**, touching the cell chooses the button directly.

> ⚠️ Before flying, try each position, page by page, propellers removed.

## Setting up

All the settings of a model fit in one text file, `/SCRIPTS/SWPAGE/<model name>.txt`. Two ways to edit it:

| | |
| --- | --- |
| ✏️ **The editor EdgeTX Switcher Config** | The recommended way. You see the radio screen while you set it up, and the file is checked exactly as on the radio. It works on computers and phones. It can also install the script, complete the EdgeTX model and copy everything to the radio. It has its own manual: [EdgeTX Switcher Config — Editor manual](EDITOR.md). |
| 📝 **A text editor** | The file stays plain text. The next part describes each line. |

After each change, copy the file to the SD card (the editor can do it) and **restart the radio**: the file is read at power-on.

Always keep a copy of your file outside the radio.

## Settings file reference

This part describes each line of the file. With the editor, you do not need to read it: it is here for reference.

### Writing rules

- One instruction per line: `PARAMETER = value`.
- Everything after a `#` is a comment.
- The file is split into sections, each with a title in square brackets.
- Keywords are written in English, in upper or lower case. Decimal numbers use a point: `0.3`.
- Plain text, saved as UTF-8 or ANSI.

| Section | Number | Content |
| --- | --- | --- |
| `[GENERAL]` | 1 | Settings common to all pages. |
| `[PAGE]` | 1 to 15 | One section per page, in display order. |
| `[STATUS]` | 0 or 1 | The status table. |
| `[FOOTER_MENU]` | 0 or 1 | The Footer menu. |
| `[TELEMETRY]` | 0 or 1 | What telemetry must confirm. |
| `[TOPBAR]` | 0 or 1 | The top bar of touch mode. |

The smallest valid file creates one page with a group of three buttons:

```
[GENERAL]
LANGUAGE = EN

[PAGE]
NAME  = MODES
GROUP = SW1 SW2 SW3 : RADIO
SW1 = angle,   ANGLE,   L10, GREEN, -
SW2 = horizon, HORIZON, L11, AMBER, -
SW3 = acro,    ACRO,    L12, RED,   -
```

### [GENERAL]

| Parameter | Values | Default | Role |
| --- | --- | --- | --- |
| `LANGUAGE` | `EN FR ES DE IT PT NL PL RU JA KO ZH AR ID` | `EN` | Language of the messages and texts of the tool. |
| `PAGE_PREV` | 1 to 6 switches, or `AUTO` | empty | Controls that show the previous page. `AUTO`: horizontal trim of the right stick, to the left. Empty: no control (the arrows of the Footer menu turn the pages). |
| `PAGE_NEXT` | 1 to 6 switches, or `AUTO` | empty | Controls that show the next page. `AUTO`: the same trim, to the right. Empty: no control. |
| `SOUND_DIR` | folder | folder of the language | Folder of the sound files, for example `/SOUNDS/en/`. |
| `MUTE` | switch | empty | Switch position that mutes the announcements. |
| `ANNOUNCE_PAGE` | `YES`, `NO` | `YES` | Announces the page number. |
| `ANNOUNCE_DELAY` | 0 to 5 s | 0.6 | Wait before a button is announced. |
| `ANNOUNCE_PAGE_DELAY` | 0 to 5 s | 0.3 | Wait before a page is announced. |
| `POPUP_TIME` | 0.5 to 10 s | 3 | How long information windows stay on screen (`POPUP=` option). |
| `STARTUP` | `MEMORY`, `DEFAULT` | `MEMORY` | State of the buttons at power-on: remembered, or default. |
| `LED_OFF` | colour | `RM_BLUE` | LED of an inactive button without an OFF colour. |
| `HIGHLIGHT` | `FILL`, `FRAME`, `NONE` | `FILL` | Active button: filled cell, framed cell, or no highlight. |
| `INDICATOR_STYLE` | `FILL`, `FRAME` | `FILL` | Look of the group indicators. |
| `GROUP_INDICATOR_MAIN` | `ON`, `OFF` | `ON` | Group indicators of the pages set to `MAIN`. |
| `SHADOW` | `YES`, `NO` | `YES` | Shadow under the texts, to read them over a background image. |
| `EMPTY_TEXT` | 8 characters | `EMPTY` in English | Text of unused buttons. Empty: blank cell. |
| `LOCK_ARMED` | channel, `>` or `<`, threshold in % | absent | “Drone armed” condition, for example `CH5 > 50`. |
| `LOCK_TOUCH` | `L1` to `L64` | absent | Logical switch that disables the touch screen while locked. |
| `LOCK_TEXT` | 16 characters, no accents | `LOCKED` in English | Text shown while locked. |
| `BUTTONS` | `SW1` to `SW6`, `-` | the six in order | Order of the buttons, `-` for a missing button (radios with four buttons). |
| `PAGE_COUNTER_GV` | 1 to 15 | absent | The firmware counts page changes in this global variable (with two “Adjust” special functions). |
| `TOUCH` | `ON`, `OFF` | `OFF` | Touch mode: view in App mode layout, top bar drawn by the widget. |
| `TRIMS` | `ON`, `OFF` | `OFF` | Touch mode: draws the four trims. |
| `SIXPOS` | source, for example `6POS` | absent | Radios with a 6-position selector: the six positions are the buttons. |
| `SIXPOS_APPLY` | switch | absent | With `SIXPOS`: the switch that applies the current position to the page. |

**Switch names.** Write them as the radio shows them.

| Switch | Writing | Example |
| --- | --- | --- |
| Physical switch: up, middle, down | `^`, `-`, `_` | `SA^`, `SC-`, `SF_` |
| All positions but one | `!` in front | `!SA_` |
| Trim, by its place: T1 right horizontal, T2 right vertical, T3 left vertical, T4 left horizontal | T, number, `-` or `+` | `T3-`, `T2+` |
| Trim, by its stick | stick, `-` or `+` | `Ail-`, `Ail+` |
| Logical switch | `L` and its number | `L25` |

### [PAGE]

| Line | Default | Role |
| --- | --- | --- |
| `NAME = text` | empty | Name of the page, 50 characters at most. |
| `TITLE = YES` | `NO` | Shows the name between the buttons and the status table. |
| `MAX_COLUMNS = n` | 3 | Buttons per row, 1 to 6, on two rows at most. |
| `GROUP_INDICATOR = ON`, `OFF` or `MAIN` | `MAIN` | Group indicators of the page. |
| `SOUND = file` | none | Sound played when the page is shown, instead of its number. |
| `GROUP = SW1 SW2 SW3 : RADIO` | none | Creates a `RADIO` or `EXCLUSIVE` group of buttons that follow each other. |
| `SWn = ...` | — | Describes button n. Without a line, or with `SWn = NONE`, the button is unused. |

Only one group can start on each row of buttons when indicators are shown. Otherwise a red **E** appears in the indicator: change how the groups are shared, the number of columns, or set `GROUP_INDICATOR = OFF`.

### The button line

```
SWn = announcement, text, outputs, ON colour, OFF colour, options
```

| Field | Content | If empty |
| --- | --- | --- |
| announcement | Name of the sound file, without `.wav`. | Required. |
| text | Text of the cell, 8 characters at most, or a pictogram. | The announcement name. |
| outputs | What the button drives, separated by spaces (16 at most). | No output. |
| ON colour | Colour of the active button. | `GREEN` |
| OFF colour | Colour of the inactive button. | LED at `LED_OFF`, cell without colour. |
| options | Keywords separated by commas. | None. |

A dash `-` means “nothing”.

| Output | Effect | For |
| --- | --- | --- |
| `L22` | Logical switch 22 follows the button. | Any button. |
| `GV3=100` | Global variable 3 is 100 when the button is on. | RADIO group. |
| `GV3=100/0` | 100 when the button is on, 0 otherwise. | Single button, EXCLUSIVE group. |
| `PAGE_PREV`, `PAGE_NEXT` | Turns the page at each press. | MOMENTARY button of the Footer menu. |

An output belongs to one button only. A global variable can be shared by the buttons of one group.

**Linked buttons.** Several buttons outside any group (on different pages, or on a page and in the Footer menu) can have exactly the same outputs, for example `L30`. They then share a single state: a press on one acts on all, and their cells and LEDs show the same state. Linked buttons are all MOMENTARY, or none; a button of a group cannot share its outputs.

| Option | Effect |
| --- | --- |
| `DEFAULT` | Button on when nothing is remembered. |
| `MUTE` | No announcement for this button. |
| `SOUND_OFF=file` | Sound played when the button turns off. |
| `TEXT_OFF=text` | Text of the inactive button. Single buttons only. |
| `BLINK=ACTIVE`, `BLINK=INACTIVE` | The cell blinks when the button is on, or off. Adjustable rhythm: `BLINK=ACTIVE 0.7/0.3`. |
| `LOCK` | Makes the button the padlock of the in-flight lock. One per file, single button, no output. |
| `POPUP=text` | On each press, an information window shows this text on top of everything for `POPUP_TIME` seconds, with the EdgeTX Switcher version number. The button acts at the same time. 60 characters at most, no comma. For all buttons, on pages and in the Footer menu. |

In the shipped file, the gear of the Footer menu (SW4) has an information window: a press also shows the installed EdgeTX Switcher version.

### [FOOTER_MENU]

```
[FOOTER_MENU]
SWITCH         = SF_, T3-, T3+, T2-, T2+
MAX_COLUMNS    = 6
MOMENTARY_TIME = 0.3
GROUP = SW1 : MOMENTARY
GROUP = SW6 : MOMENTARY
SW1 = prev, £P£ARROW_L_ON£P£, PAGE_PREV, YELLOW, GREEN, TEXT_OFF=£P£ARROW_L_OFF£P£, MUTE
SW6 = next, £P£ARROW_R_ON£P£, PAGE_NEXT, YELLOW, GREEN, TEXT_OFF=£P£ARROW_R_OFF£P£, MUTE
```

| Parameter | Default | Role |
| --- | --- | --- |
| `SWITCH` | `SF_` | 1 to 6 controls that show the menu while held: momentary switch, trim or logical switch. Neither a button SW1 to SW6, nor a control already used to turn pages. |
| `MAX_COLUMNS` | 3 | Buttons per row. The menu must not cover the buttons of the pages. |
| `MOMENTARY_TIME` | 0.3 | Length of the pulse of a MOMENTARY button, 0.1 to 5 s. |
| `GROUP = SWn : MOMENTARY` | — | Makes the button MOMENTARY. Without this line, it is a single button. |

The Footer menu has no group of several buttons.

### Pictograms

The text of a button can be a pictogram, written alone in the field: `£P£NAME£P£` for the filled shape, `£P£NAME_OFF£P£` for the outline.

![The available pictograms](../img/pictograms.png)

### [STATUS]: the status table

Each cell watches a channel and shows a text according to its value. It picks the line whose value is closest to the value of the channel.

```
[STATUS]
CELLS       = 6
MAX_COLUMNS = 3
S1 = CH5
S1 = 0,   disarm, DISARMED, NONE
S1 = 100, armed,  ARMED,    FRAME, RED, BLINK=YES
```

| Line | Role |
| --- | --- |
| `CELLS` | Number of cells, 1 to 12 (6 by default). |
| `MAX_COLUMNS` | Cells per row (3 by default). |
| `Sn = CHn` | Cell n watches channel n (CH1 to CH32). |
| `Sn = value, name, text, display, colour, BLINK=` | One line per value: value in % (-150 to 150), name, text of 8 characters at most, `NONE`, `FRAME` or `FILL`, colour, blinking `BLINK=YES` or `BLINK=0.7/0.3`. |

Without any `Sn` line there is no table: the buttons take the whole height.

### [TELEMETRY]: confirmation by telemetry

The section is optional and needs EdgeTX Switcher 0.7.3 or later: an older script refuses a file that contains it. It describes up to 12 channels; for each one, a sensor and what it must say for each value of the channel.

```
[TELEMETRY]
FAIL_DELAY = 3
CH5 = FM
CH5 = 0,    DISARMED
CH5 = 100,  ARMED
CH6 = FM, mode_fail, 5
CH6 = -100, IS ANGL STAB
CH6 = 0,    IS HOR
CH6 = 100,  IS ACRO AIR
```

| Line | Role |
| --- | --- |
| `FAIL_DELAY` | Common delay before the cross and the announcement, from 0.5 to 20 seconds (3 by default). |
| `FAIL_SOUND` | Common failure announcement, in `SOUND_DIR`. Without this line: “Telemetry failure”, supplied in `/SCRIPTS/SWPAGE/LANG/`. |
| `CHn = sensor, announcement, delay` | Checked channel and name of the sensor, as the radio shows it. The announcement and the delay of this channel are optional; `-` takes the common setting. |
| `CHn = value, check` | One line per value of the channel, as in the status table: value in %, then what the sensor must say. |

| Check | Confirmed when |
| --- | --- |
| `ARMED`, `DISARMED` | The drone is armed, disarmed (`FM` sensor). |
| `IS ANGL STAB` | The text of the sensor is one of these words. |
| `NOT RTH` | The text of the sensor is none of these words. |
| `> 50`, `< 50` | The number given by the sensor is above, below. |
| `-` | Never checked: no sign, no announcement. |

Write **every** value of the channel, with `-` for those that are not checked: a missing value would be read as the nearest one. The sign appears in each cell of the status table that watches the channel. If no sound file is found, the radio plays two beeps.

### Colours

| Name | Code | Name | Code |
| --- | --- | --- | --- |
| `RED` | FF0000 | `CYAN` | 00FFFF |
| `GREEN` | 00FF00 | `PURPLE` | 8000FF |
| `BLUE` | 0000FF | `MAGENTA` | FF00FF |
| `ORANGE` | FF8800 | `PINK` | FF4080 |
| `AMBER` | FFAA00 | `WHITE` | FFFFFF |
| `YELLOW` | FFFF00 | `BLACK`, `OFF` | 000000 (LED off) |
| `RM_BLUE` | 105C98 | | |

Any other colour is written as six hexadecimal digits, without `#`: `FF8800`.

> 🎨 **Readability tips.** Keep red and blinking for dangerous states. Keep one colour per meaning on every page. If everything blinks, nothing stands out.

### [TOPBAR]: the top bar of touch mode

One line `ZONE = …` per zone, from left to right, 8 zones at most. The width goes from 1 to 7 units; their total does not exceed the width of the bar (6 units on 480 px). Without a `[TOPBAR]` section, the bar shows the state of the radio, the page and the time.

| Zone | Line | Example |
| --- | --- | --- |
| `PAGE` | `ZONE = PAGE, width` | `ZONE = PAGE, 1` |
| `TIME` | `ZONE = TIME, width` | `ZONE = TIME, 1` |
| `RADIO` | `ZONE = RADIO, width` | `ZONE = RADIO, 1` |
| `VALUE` | `ZONE = VALUE, width, source, label` | `ZONE = VALUE, 1, tx-voltage, BAT` |
| `TIMER` | `ZONE = TIMER, width, number` | `ZONE = TIMER, 1, 1` |
| `TEXT` | `ZONE = TEXT, width, text, colour` | `ZONE = TEXT, 2, TINYWHOOP, WHITE` |
| `SWITCH` | `ZONE = SWITCH, width, switch, text ON, colour ON, text OFF, colour OFF` | `ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464` |

The label of `VALUE`, the number of `TIMER` and the colour of `TEXT` are optional. Texts have 12 characters at most. A colour is a name or an `RRGGBB` value; `-` keeps the default colour.

### Languages

`LANGUAGE` chooses the language of the messages: English, French, Spanish, German, Italian, Portuguese, Dutch, Polish, Russian, Japanese, Korean, Chinese, Arabic, Indonesian. Russian, Japanese, Korean and Chinese need an EdgeTX firmware in the same language. As EdgeTX has no Arabic font, messages stay in English with `AR`. Keywords and button texts are never translated.

## Messages and troubleshooting

EdgeTX Switcher never stays silent: every problem produces a message.

### Where to read the messages

| Place | What you read there |
| --- | --- |
| Screen of the buttons | The full message: a title, then what to do. An error in the file gives the number of the line concerned. |
| Top bar | “-/-”: the engine is not running. “ERR”: the file contains an error. “AUDIO -”: one or the other. |
| SD card | `/SCRIPTS/SWPAGE/error.log` contains the last error message. |

### Most common messages

| Message | What to do |
| --- | --- |
| “EdgeTX Switcher is not started” | Create or turn back on the special function **Lua Script > swpage** (step ④), then restart the radio. |
| “File missing” | Give the file the exact name of the model, in `/SCRIPTS/SWPAGE/`. |
| “library missing or unreadable” | Copy `swlib.lua` to the SD card again. |
| “EdgeTX 2.12 or newer is required” | Update the radio. |
| “This screen needs a setting” | In UI Setup, tab of that screen: Layout = Full screen, Top bar on, Flight mode, Sliders and Trims off (step ⑤). In touch mode: App mode layout. |
| “The buttons have changed” | Restart the radio. |
| “the file is not plain text” | Save the file as UTF-8 or ANSI. |
| “[TOPBAR]: n units at most on this screen” | Reduce the width or the number of the `[TOPBAR]` zones. |
| “SIXPOS: … unknown on this radio” | Write the name of the selector source as the radio shows it, or remove `SIXPOS` on a radio with buttons SW1 to SW6. |
| Message with a line number | Fix the line shown. The editor shows the same messages and points to the line. |

### Symptoms without a message

| Symptom | Likely cause and fix |
| --- | --- |
| Pages do not turn. | The switch of `PAGE_PREV` or `PAGE_NEXT` is misspelt: write it as the radio shows it. |
| Turning pages offsets a stick. | The trim used still trims: disable it in the flight modes. |
| An LED has a wrong colour every other time. | An “Allow Lua override” box is not ticked. |
| One press acts on several buttons. | The buttons are in an EdgeTX group: set “Group” to “---”. |
| A red “!” marks a cell. | The logical switch is not Sticky, or V1 and V2 are not at “----”. |
| A red “E” fills an indicator. | Two groups start on the same row: review the layout of the page. |
| The state is not taken back at power-on. | The button has no output, or the logical switch is not “Persistent”. |
| A button is not announced. | The sound file is missing, or the `MUTE` switch is in position. |
| The page or AUDIO indicator does not appear. | Place the SwPgNum or SwAudio widget in the top bar (step ⑤, points **9** to **12**). |
| A change has no effect. | Restart the radio. |
| A red cross although the drone is armed. | Telemetry is off or too slow (ELRS Telem Ratio setting, never **Race**), or the delay is too short. |
| Neither tick nor cross. | The `FM` sensor is missing from the model, telemetry is off on the drone, or this state has no check in `[TELEMETRY]`. |
| A text or a line is missing on the screen, or stays there when it should not. | Create an empty file `/WIDGETS/SwPage/classic.txt` on the SD card and restart the radio: the whole screen is then drawn again each time, as before version 0.7.4. Please report it too, with a photo. |
| Touching does nothing. | Make a long press on the screen. Check `TOUCH = ON` and the App mode layout. During the in-flight lock, touch is off. |
| 6-position selector: a position does nothing. | It is the position already in place: go through another position, or use the `SIXPOS_APPLY` switch. |

> 🧭 **Method.** Look at the top bar, read the message, fix the line shown, then restart the radio. When in doubt, go back to the last copy of the file that worked: the editor keeps a history of your versions.

## Safety

EdgeTX Switcher is designed never to leave an output in an unknown state.

- **The file is checked before any action.** At the slightest error, no output is changed.
- **Only the buttons SW1 to SW6 trigger a function** (or the positions of the 6-position selector), as well as touching the cells in touch mode, if you turn it on. Never a switch.
- **During the in-flight lock**, neither the buttons, nor touch, nor the keys of the widget act.
- **A RADIO group always has an active output.** The new output turns on before the old one turns off.
- **The screen shows the real state.** An output changed elsewhere in the model is restored at once.
- **The radio never starts locked**, and disarming always unlocks, even if the script meets an error. If the arming channel cannot be read for a moment in flight, the radio stays locked.
- **If the radio restarts by itself in flight** (power cut or freeze), EdgeTX starts again without running the Lua scripts. Sticky logical switches keep their state: your functions stay as before the cut, but the buttons SW1 to SW6 and their display no longer act. Land, then switch the radio off and on.

> ⚠️ **Precautions**
>
> - Remove the propellers before trying settings that affect the throttle.
> - Keep arming on a physical switch of the radio.
> - After each change, check each button, page by page.
> - Keep a copy of your file outside the radio.

### The load on the radio

EdgeTX Switcher is made to stay light, even on the least powerful radios:

- EdgeTX computes and sends the channels in a priority task; Lua scripts always come after. EdgeTX Switcher therefore cannot delay the flying controls.
- The screen is drawn again only where something changes. Twenty times a second, the script uses about 580 Lua instructions and the display about 300, for a limit of 20,000 set by EdgeTX. Pressing a button takes about 5,000 of them, and changing page 14,000 at most. With twelve channels checked by telemetry, the maximum, the script goes up to 3,000. These figures are measured on the test bench, with the real code of the script.
- With the EdgeTX 2.12.5 firmware compiled for a computer, the display of the radio takes about half the work it took with version 0.7.3, for the same picture.
- The settings file is read in small pieces at start-up, then the parts only used to read it are freed from memory.

To see the real load on your radio, open the **Statistics** screen of the main menu, **DEBUG** page: **Tmix max** is the longest computation of the channels, and **Lua scripts** gives the longest duration of the scripts. Reset the values on this page, use the radio on the ground for a few minutes while changing pages, then read them again.

## Compatible radios

EdgeTX Switcher adapts by itself to the screen size, fonts and LEDs of the radio. The same file gives the same screen on each radio.

![The same settings on four screen sizes](../img/radios.png)

| Radio | Screen | To do | Status |
| --- | --- | --- | --- |
| RadioMaster TX15 MAX | 480 × 320 | Nothing | ✅ Tried on the radio |
| RadioMaster TX15, GX15 | 480 × 320 | Nothing | Planned, not tried yet |
| RadioMaster TX16S MK3 | 800 × 480 | Nothing | Planned, not tried yet |
| RadioMaster GX10 | 320 × 240 | Nothing (EdgeTX newer than 2.12.5) | Planned, not tried yet |
| Jumper T15 Pro, T15-H7, T22 | 480 × 320 | Nothing | Planned, not tried yet |
| Jumper T18H7 | 480 × 272 | Nothing | Planned, not tried yet |
| HelloRadioSky V15 | 480 × 272 | Nothing | Planned, not tried yet |
| HelloRadioSky V12 | 320 × 240 | Nothing | Planned, not tried yet |
| FlySky ST16 | 480 × 320 | Nothing | Planned, not tried yet |
| Jumper T15 | 480 × 320 | Buttons set to **Toggle**: its LEDs cannot be driven. | Planned, not tried yet |
| FlySky PA01 | 320 × 240 | Four buttons: `BUTTONS = SW1 SW2 SW3 SW4 - -` | Planned, not tried yet |
| RadioMaster TX16S MK II and MK I, Jumper T16 and T18 | 480 × 272 | 6-position selector: `SIXPOS = 6POS` | ⚠️ Experimental: never tried on a real radio |

"Planned, not tried yet": the radio is taken into account (screen size, fonts, LEDs, buttons) and checked by the test bench, but nobody has tried it for real yet. Run a full test on the ground, props off, before flying.

| Not supported | Reason |
| --- | --- |
| Radios with a monochrome screen (Boxer, Zorro, TX12, Pocket, MT12…) | The widget needs a colour screen. |
| Colour radios with neither function buttons nor a 6-position selector (FlySky NV14, EL18…) | There are no buttons to turn into pages of buttons. |

Touch mode needs a radio with a touch screen (TX15, TX16S, T18…). On a 320 px wide screen, prefer three columns at most and short texts.

## Glossary

| Term | Definition |
| --- | --- |
| 2POS | Button type that changes position at each press. |
| 6-position selector | Six lit keys, only one pressed at a time (TX16S MK II, T16, T18). |
| App mode | Layout of an EdgeTX view: a single widget over the whole screen, without the EdgeTX top bar or trims. |
| Full screen | State of a widget that receives touches and the keys of the radio. It is reached by a long press. |
| Top bar | Band at the top of the screen: state of the radio, time, top bar widgets. |
| Touch mode | Option of EdgeTX Switcher that lets you touch the cells on the screen. |
| Global variable | Number of the model, GV1 to GV15, read by the mixes. |
| Group | Buttons that follow each other and make one setting: only one is on at a time. |
| Group indicator | Square cell on the left of a row: number of the active button of the group. |
| Logical switch | Virtual switch of the model, L01 to L64. |
| Channel | Signal sent to the drone, CH1 to CH32. |
| Engine | The `swpage.lua` script. It reads the buttons and drives the outputs, LEDs and announcements. |
| Footer menu | Row of buttons common to all pages, shown while its switch is held. |
| MOMENTARY button | Footer menu button that gives a short pulse at each press. |
| Output | What a button drives: a logical switch or a global variable. |
| Page | A set of functions for the six buttons. |
| Sensor | Value received from the drone by telemetry, listed in **Model > Telemetry**. `FM` is the flight mode. |
| Single button | Button in no group: each press turns it on or off. |
| Special function | Line of the model that triggers an action. One of them starts the engine. |
| Status table | The cells at the bottom of the screen, showing the state of the channels. |
| Sticky | Logical switch type that keeps its state. It is the only one a script can drive. |
| SwPage, SwPgNum, SwAudio | Technical names of the widgets: the button table, the page indicator and the AUDIO ON / OFF indicator. |
| Telemetry | Information sent by the drone to the radio. |
| Toggle | Button type that is on only while pressed. |
| Widget | Small display program placed in a zone of the screen. |

## Reporting a problem

Problems, questions and ideas are written on the project page, on GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). A free GitHub account is needed. Please write in **English or French**.

Give the radio, its EdgeTX version, the EdgeTX Switcher version (shown by the gear of the Footer menu in the shipped file), what you did, what you expected and what happened. The message shown by the radio, your settings file (`/SCRIPTS/SWPAGE/<model>.txt`) and a photo of the screen help a lot. With the editor, ⚙️ > **Report a problem** copies the useful information for you.

Reports are public: leave out anything personal.

## Version history

| Version | Changes |
| --- | --- |
| 0.7.5 | **Simpler installation**: if the screen is not set right or the engine is not started, the message says what to do, with the words of the menus of the radio. New **SwAudio** widget for the top bar: AUDIO ON or AUDIO OFF, following the `MUTE` switch. The settings and the files stay the same. |
| 0.7.4 | **Lighter display**, with the same look: the radio keeps on the screen what does not change, instead of drawing everything again twenty times a second. The settings and the files stay the same. |
| 0.7.3 | **Confirmation by telemetry** (optional `[TELEMETRY]` section): a small green tick in the cell of the status table when the drone confirms the requested state, a small red cross and an announcement when it does not. Delay and announcement common or own to each channel. Without this section, nothing changes. |
| 0.7.2 | Safer lock in flight: if the arming channel cannot be read for a moment, the radio stays locked; if the script meets an error, disarming always gives the touch screen back. |
| 0.7.1 | First published version: EdgeTX Switcher (the radio script) and its editor EdgeTX Switcher Config. |

## Annex: installing by hand

This annex is only for those who do not want to use the editor: the editor does everything below itself.

The pictures come from a 480 x 320 radio. On a radio without a touch screen, use the scroll wheel and the ENTER key instead of touching.

### ① Copy the files to the SD card

Download `EdgeTX-Switcher_v<version>.zip` from the [download page](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Unzip the package and copy its content to the root of the SD card: the `SCRIPTS` and `WIDGETS` folders fall into place by themselves. On the card, the files keep their technical names.

| File | SD card folder |
| --- | --- |
| `swpage.lua` (the engine) | `/SCRIPTS/FUNCTIONS/` |
| `swlib.lua` and the `LANG` folder | `/SCRIPTS/SWPAGE/` |
| your settings file | `/SCRIPTS/SWPAGE/` |
| **SwPage** widget (the buttons and the table) | `/WIDGETS/SwPage/` |
| **SwPgNum** widget (the page indicator) | `/WIDGETS/SwPgNum/` |
| **SwAudio** widget (the AUDIO ON / OFF indicator) | `/WIDGETS/SwAudio/` |

**The settings file has the exact name of the model.** For the model “TinyWhoop”, it is called `TinyWhoop.txt`. A commented example is provided in each language: `LANG/EN/MODEL_EXAMPLE.txt`, `LANG/FR/MODEL_EXAMPLE.txt`…

The sound files of the announcements (`.wav`) go in the sound folder of your language, for example `/SOUNDS/en/`.

### ② Prepare the buttons SW1 to SW6

Touch the EdgeTX logo, then **Model Settings**, and scroll down to **Customizable Switches**. Set the six buttons as follows:

| Setting | Value |
| --- | --- |
| Type | **2POS** |
| Group | **---** (none) |
| Allow Lua override, under the OFF colour | **on** |
| Allow Lua override, under the ON colour | **on** |

In **Pre-start Checks**, part **Switches**, touch SW1 to SW6 until they are white. Otherwise the radio stops on a warning at each start: it is EdgeTX Switcher that puts back the state of the buttons.

On a radio with a 6-position selector, this step does not apply.

### ③ Prepare the logical switches

Each logical switch driven by a button is set as follows: function **Sticky**, V1 and V2 at **---**, **Persistent on**. Global variables need no setting.

For the in-flight lock, add:

- logical switch **L60**: Sticky, V1 and V2 at **---**, **Persistent off**;
- a special function: switch **L60**, action **No Touch**, enabled.

### ④ Start the engine

In **Model Settings**, **Special Functions** tab, touch **+**, choose a free line and fill it in:

| Trigger | Function | Value | Repeat | Enable |
| --- | --- | --- | --- | --- |
| **ON** | **Lua Script** | **swpage** | **On** | **on** |

![On the left, the special function; on the right, the six buttons of step ②](img/install_model.png)

### ⑤ Place the widgets

Give the buttons a screen of their own: your other screens do not change.

![The UI Setup menu, then the + tab and the Add Screen button](img/install_screen1.png)

- **1** and **2**: touch the EdgeTX logo, top left, then **UI Setup**.
- **3** and **4**: touch the **+** tab, then **Add Screen**. The settings of the new screen open.

![The Full screen layout, then the three settings to turn off](img/install_screen2.png)

- **5**: touch the drawing next to **Layout** and choose **Full screen**.
- **6**: turn off **Flight mode**, **Sliders** and **Trims**. Keep **Top bar** on.
- **7**: touch **Setup widgets**, then the frame.

![The SwPage widget, then the tab of the top bar](img/install_screen3.png)

- **8**: choose **SwPage**. Touch the EdgeTX logo to go back to the settings.
- **9** and **10**: touch the first tab, **Top Bar**, then **Setup widgets**.

![A free slot of the bar, then the SwPgNum widget](img/install_bar.png)

- **11**: touch a free slot. If the radio offers “Remove widget”, the slot is taken, even if it looks empty: try the next one.
- **12**: choose **SwPgNum**, the page indicator. Do the same with **SwAudio** in another slot if your file has a `MUTE` line: it shows when the announcements are cut.

Go back to the main screen, then swipe to the new screen (or PAGE key).

![The buttons, with the two indicators in the top bar](img/install_done.png)

### ⑥ Free the trims you use

A trim that turns pages or shows the Footer menu must no longer offset its stick. In the **flight modes** of the model, disable each of these trims. EdgeTX Switcher can still use it.

> ⚠️ The disabled trim no longer trims its stick. On an FPV drone (Betaflight, iNav), trims are not used in flight: it makes no difference. On a plane, a glider or a helicopter, do not use the stick trims for EdgeTX Switcher.

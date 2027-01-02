# EdgeTX Switcher Config — Editor manual

Version 0.26.3

**Set EdgeTX Switcher up while seeing the screen of your radio.** EdgeTX Switcher Config works on a project: a copy of the files of your radio, kept on your device. You change the settings, the EdgeTX model and the radio settings with a click; it saves everything together, then writes it to the radio. It can also install the script and complete the EdgeTX model. It works on a computer and on a phone, without an Internet connection.

**Your files and settings never leave your device. Nothing is sent over the Internet.** The editor works entirely without a connection, even in airplane mode. Before writing, it only reads the number of its latest version, to update itself if needed. The Announcements page also downloads its voice engine, once and at your request; your announcements are not sent.

**Contents**

1. [At a glance](#at-a-glance)
2. [Installing the editor](#installing-the-editor)
3. [First steps](#first-steps)
4. [TEST mode](#test-mode)
5. [EDIT mode](#edit-mode)
6. [Announcements](#announcements)
7. [Touch mode and the top bar](#touch-mode-and-the-top-bar)
8. [Radios with a 6-position selector](#radios-with-a-6-position-selector)
9. [Checking](#checking)
10. [The project](#the-project)
11. [The Project menu](#the-project-menu)
12. [Save or export](#save-or-export)
13. [The EdgeTX model](#the-edgetx-model)
14. [Connect a button to a need](#connect-a-button-to-a-need)
15. [Link the buttons to the channels](#link-the-buttons-to-the-channels)
16. [The ground check](#the-ground-check)
17. [Reading a whole EdgeTX model](#reading-a-whole-edgetx-model)
18. [Ready-made profiles](#ready-made-profiles)
19. [Histories](#histories)
20. [The log](#the-log)
21. [Quitting](#quitting)
22. [Tool settings](#tool-settings)
23. [Keyboard shortcuts](#keyboard-shortcuts)
24. [Updating, uninstalling](#updating-uninstalling)
25. [Frequently asked questions](#frequently-asked-questions)
26. [Reporting a problem](#reporting-a-problem)
27. [Version history](#version-history)

## At a glance

| | |
| --- | --- |
| 👀 **You see the result** | The preview copies the radio screen pixel for pixel, with the same fonts and the same layout. |
| 🎮 **You try it before flying** | In TEST mode, the buttons, pages, Footer menu, lock and touch mode react as on the radio, voice announcements included. |
| ✅ **You save without errors** | The file is checked exactly as on the radio, with the same messages. The EdgeTX model is checked too. |
| 💾 **Everything goes together** | The editor works on a project, a copy of the files of the radio: EdgeTX Switcher, its settings, the EdgeTX model, the radio settings and the files used are read, saved and copied together, never by halves. |
| 🧩 **The installation is done for you** | Buttons SW1 to SW6, logical switches, special functions, the screen of the buttons and the top bar are set by the editor, without touching what you set by hand. |
| 🔌 **One button, one need** | You connect a switch to “Arm”, “Flight mode” or “Flaps” with a cable; the editor writes the logical switches and the channels. |
| 🔗 **The buttons are linked to the channels** | The editor says what each button sends, writes the mixes for you and gives the ranges to enter in the flight controller. |
| 🛬 **You check on the ground with a sheet** | Everything the model does, line by line, with the expected values and boxes to tick. |
| 🕒 **You lose nothing** | Each opening and each save keeps a dated version; a log keeps every message. |
| 📝 **Your file stays yours** | Only the changed lines change; your comments are kept. |

The editor is optional: the settings file stays plain text, which any text editor can change. Everything works locally, on your device.

## Installing the editor

> 🔒 **Your files and settings never leave your device. Nothing is sent over the Internet.**
> The editor is installed once, then it works without a connection, even in airplane mode.

When the browser offers it, the start page also shows the **Install the app** button.

Two ways to install it, as you prefer:

| | |
| --- | --- |
| 🌐 **From the editor page** (the simplest) | An Internet address is used **only once**, to get the editor, like a download. After that, it opens from its icon, without Internet. Your files never go over the Internet. |
| 📦 **From the zip file** (100% offline) | To never use an Internet address: you download `EdgeTX-Switcher-Config-App.zip` once, and everything then happens on your computer. |

**Editor address:** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)  
**Try it at once, nothing to install:** [https://edgetx-switcher.github.io/#demo](https://edgetx-switcher.github.io/#demo) opens the example in TEST.  
Fully offline: `EdgeTX-Switcher-Config-App.zip` on the [download page](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**Which device do you have?** Follow its part, just below.

| Device | Part to follow |
| --- | --- |
| 🤖 **Android** phone or tablet | “Android phone or tablet” |
| 📱 **iPhone** or **iPad** | “iPhone or iPad” |
| 🪟 **Windows**, 🍎 **Mac** or 🐧 **Linux** computer | “Computer: from the editor page” or “Computer: 100% offline” |

Recommended browser: **Google Chrome** or **Microsoft Edge**. They are the only ones that write directly to the radio's SD card. Other browsers work too, but they give no access to folders (see [Without access to folders](#without-access-to-folders)).

Menu names may differ slightly with the browser version.

> ⚠️ **Did you open the page from Facebook, Messenger or another app?** The editor cannot be installed from there. Touch **⋮**, then **Open in external browser**, or copy the address into Chrome (Safari on an iPhone).

### Android phone or tablet

1. Open **Chrome** and type the editor address.
   ➜ The editor appears.
2. Tap the **⋮** menu (three dots, top right).
3. Tap **Install app** (or **Add to Home screen**), then **Install**.
   ➜ The **Switcher Config** icon appears on the home screen.

![Installing the editor on Android](img/install_android.jpg)

That's it. From now on, open the editor by tapping its icon: it opens full screen and works without Internet.

On a phone, complete backups and sheets go to the **Downloads** folder.

**Without an Internet address:** copy `index.html` to the phone, for example to Downloads, then open it with Chrome from the file manager.

**More room for the radio screen:**
- the **⛶ Full screen** button, in the top bar, hides the address bar of the browser and the phone's bar; the same button (or the Back gesture) leaves it;
- the **Global · Footer · Status · Bar** tabs show only when the page is right at the top: they slide away as soon as you scroll a few pixels down, and come back when you scroll up to the top; the top bar always stays in sight;
- the bar keeps only the action buttons, which share its width, even in large text: the model, its folder and its state (saved or not) are on a line just under the bar, the language, the documentation, the log and the tool settings are behind the gear ⚙️; an orange dot on **Save · Export** shows unsaved changes;
- long help texts are summed up in a few words followed by a **?**: touch it to read the whole help.

**Access to the project on Android.** Chrome on Android asks again for access to the project folder each time the editor is opened: it is a security rule of the browser, which the editor cannot lift. So on the start page, one touch on **Resume** allows the folder, then reopens your work: the model, its background picture and the changes not yet saved.

A finger on the keys SW1 to SW6 scrolls the page, as anywhere else. A long press on a key still copies it.

![The editor on a phone](img/editor_phone.jpg)

### iPhone or iPad

1. Open **Safari** and type the editor address.
   ➜ The editor appears.
2. Tap the **Share** button (a square with an arrow pointing up).
3. Tap **Add to Home Screen**, then **Add**.
   ➜ The **Switcher Config** icon appears on the home screen.

![Installing the editor on iPhone or iPad](img/install_iphone.jpg)

That's it. From now on, open the editor by tapping its icon.

On iPhone and iPad, the browser gives no access to folders: the editor keeps your projects inside the application. To write a project to the radio, make a **Complete backup (.tar.gz)**, then copy its content to the SD card with a computer (see [Without access to folders](#without-access-to-folders)).

On iPhone and iPad, only the editor page works: these devices do not open the editor from a file. This has not yet been tried on a real iPhone or iPad; if something does not work, please report it.

### Computer: from the editor page

1. Open **Chrome** or **Edge** and type the editor address.
   ➜ The editor appears.
2. Click **Install the app**, at the top of the editor, or the small install icon at the right of the address bar.
3. Confirm with **Install**.
   ➜ The editor opens in its own window, and its icon appears in the Start menu, the Dock or on the desktop.

![Installing the editor on a computer](img/install_desktop.jpg)

That's it. From now on, open the editor from its icon, with or without Internet. It remembers your settings, your SD card folder and your destinations.

On a Mac, Safari can install it too (**File** menu > **Add to Dock**), but only Chrome and Edge write directly to the SD card.

### Computer: 100% offline

1. **Extract** `EdgeTX-Switcher-Config-App.zip`:
   - **Windows**: right-click the zip file > **Extract All…**, then open the new folder;
   - **Mac**: double-click the zip file: a folder appears next to it.
2. **Start the editor:**
   - **Windows**: double-click **Start EdgeTX Switcher Config (Windows).bat**.
     If Windows shows “Windows protected your PC”, click **More info**, then **Run anyway**. This message appears because the file is free and not signed by a company; it only starts the editor on this computer.
   - **Mac**: right-click **Start EdgeTX Switcher Config (Mac).command**, then **Open** (the first time only). If the Mac still refuses, open **System Settings** > **Privacy & Security**, then click **Open Anyway**. Python 3 is needed: if it is missing, the window says so; then use the editor page.
   - **Linux**: run `start-linux.sh` (Python 3 needed).
   ➜ A small black window opens: leave it open. The editor then opens in Chrome or Edge.
3. Click **Install the app**, at the top of the editor, then **Install**.
   ➜ The editor opens in its own window, and its icon appears in the Start menu, the Dock or on the desktop.

![The Windows warning on the first start](img/install_smartscreen.jpg)

That's it. From now on, open the editor from its icon: it no longer needs the black window. The launcher's small server can only be reached from this computer.

### Checking that nothing goes over the Internet

After installing, turn off Wi-Fi (or switch to airplane mode), then open the editor from its icon: it works normally. The editor uses no online service: no statistics, no advertising, no account. Its only reading on the Internet is the number of its latest version, before each writing, to stay up to date. The site that hosts the editor page only sees that the page was opened, like any page; it never sees your files. The Announcements page also downloads its voice engine, once and at your request; your announcements are not sent.

### Without installing anything

On a computer, double-clicking `index.html` opens the editor in the browser. It is handy for a try. In that case, the browser asks again for access to the project folder each time.

### If the installation does not work

- **I don't see “Install the app”.** Use Chrome or Edge (Safari on iPhone and iPad). On Android, look in the **⋮** menu. The editor may already be installed: look for its icon.
- **The .bat file says to extract the zip.** The zip was not extracted: right-click the zip file > **Extract All…**, then start the .bat file from the new folder.
- **I closed the black window.** The installed app works without it. Before installing, simply start the launcher again.
- **The launcher says the port is already taken.** Another program uses port 8765. Close it, then start the launcher again.

## First steps

**A project is a working copy of the files of your radio, kept on your device.** It brings together three things that always go together: the structure of the SD card, the EdgeTX model and the EdgeTX Switcher settings. You work on the project, then you write it to the radio. The editor never works directly in the radio.

The first time, touch **New project**:

| Step | |
| --- | --- |
| **1. Starting structure** | The radio plugged in by USB, a folder of the device (the structure of Companion, a copy of the SD card) or a complete backup. The editor checks that it really is the structure of a radio. Nothing in it is changed. |
| **2. Model and settings** | The EdgeTX model: the one selected on the radio is proposed; **New model…** makes one. Its settings: keep those of the structure, or replace them with a profile (quad, tinywhoop, plane, glider, helicopter, car…) or with empty settings. |
| **3. Project folder** | An empty folder of this device: you can create one in the window that opens. A folder that already holds files, or the root of a disk or a card, is refused. |

The steps are done one after the other; **Change** goes back to a step already done. **Create the project** then copies the files, reads them again and compares them. Logs, screenshots, firmwares and the voices of the other languages are left out.

You already have the structure of a radio in a folder of this device, for example the one of Companion? **Open a project** opens it as it is.

![The home screen of the editor](img/editor_home.jpg)

![New project](img/editor_steps.jpg)

**The next times.** A large **Resume** button shows the model and the date: it reopens everything, the changes not yet saved included. Below it, **Project folder** shows where the project is, and **Change** opens another one.

**The path of the folder.** A browser gives the editor only the name of a folder, never its path. On a computer, touch the pencil beside the folder and paste its complete path once: the editor checks that it leads to this folder, keeps it on this device and shows it everywhere. A symbol tells the root of a card or of a disk from an ordinary folder.

![Resume](img/editor_resume.jpg)

**What you are working on.** The model, the project and the words “saved” or “not saved” are always in sight, on the Buttons page and on the Model page: beside the name in the top bar, or on a line just under it on a phone and in a narrow window. Touch this line to open the **Project** menu.

Later, everything is in the two menus of the top bar, **Project** and **Save · Export**, the same on the Buttons page and on the Model page. A complete backup dropped on the page becomes the starting point of a new project; a file alone is not opened, because it goes with its model and its structure. At the first start, a short guided tour shows the screen; it can be seen again from the tool settings.

To reach the SD card, plug the radio in by USB and choose **USB Storage** mode on the radio: the card appears as a USB stick.

**A project is never at the root of a card or of a disk.** It is a folder of your device. If you choose the radio itself, the editor offers to make a new project from it. It also checks that the folder chosen really is the structure of a radio (file `edgetx.sdcard.version`, folders `MODELS`, `SCRIPTS`…); if not, it refuses it and says so. See [The project](#the-project).

**The working screen** reads from left to right:

- on the left, the **pages** as thumbnails;
- in the middle, the **keys** of the radio and the radio **screen**;
- on the right, the tabs **Global**, **Footer**, **Status** (and **Bar** in touch mode), then the **settings** of the chosen element.

On a phone or in a narrow window, these tabs (**Global**, **Footer**, **Status**, **Bar**) are above the pages.

The **radio** is recognised by itself when you open a project. To choose another one, click its name, under the name of the file (or ⚙️ > 🔧 > **Radio and screen sizes**): each radio has its own line, even when two radios have the same screen. The preview takes the size of its screen, and the keys take the shape of its buttons when it is known ([details](#tool-settings)).

Each setting has a one-sentence help behind a small **?**, with a link to the part of the manual. **Large text** and permanently shown help are set in the tool settings.

## TEST mode

The file opens in **TEST** mode (in green). On the preview, a green **T** badge at the top left of the top bar, in place of the EdgeTX logo of the radio, recalls the mode; in EDIT, a red **E** blinks. The rest of the bar stays visible. The screen reacts like the radio screen: try your settings before copying them.

![TEST mode](img/editor_simulation.jpg)

| To… | Do… |
| --- | --- |
| Press a button | Click its key or its cell, or type 1 to 6 on the keyboard. |
| Change page | Click the arrows under the screen, or use ← and → on the keyboard. |
| Show the Footer menu | Turn on the **Footer** switch (the name of each switch is written just above it). |
| Hear the announcements | Turn on the **Audio** switch. The announcements are those of the buttons and of the pages; the names of the status table are texts, on the radio as here, and are not spoken. Those of the Play track functions and of the [Lua scripts of the model](#the-lua-scripts-of-the-model) are always heard: on the radio too, the `MUTE` switch does not cut them. |
| Hear and see the beeps | Look at the **Beeps** loudspeaker, to the right of **Armed**: it lights up at each beep of the radio (see [below](#the-beeps)). |
| Drive the test with the real radio | Plug it in by USB, in Joystick mode (see [below](#the-real-radio)). |
| Try the in-flight lock | Turn on the **Armed** switch. If the padlock is closed, LOCKED is shown and the buttons are locked; if only trims turn the pages, the arrows no longer turn them. |
| Change the status table | Drag the ranges of the channels under the screen (or ← and → when a range is selected). |
| Move a stick | Drag its drawing under the screen, when the radio has LEDs around its sticks (see [below](#the-sticks-and-their-leds)), or use the **TEST** part of the **Model** page. |
| Simulate the answer of the drone | Under **Simulated telemetry** (when the [confirmation by telemetry](#confirmation-by-telemetry) is on), touch a channel so that the drone no longer confirms it. |
| Go back to the starting state | Click **Reset**. |

Under each key, the text of its cell is shown, as on the radio.

**One radio is tested.** When the set has an EdgeTX model, this mode and the **TEST** part of the **Model** page show the same radio: arming, channels, Footer menu, sound, current page, buttons pressed and trims are the same on both sides. The channels are computed from the model as it will be after the save.

- **Armed** and the ranges of the channels move the controls of the model: to arm a model whose arming asks for SE down, SF pressed and the throttle at zero, the editor makes these moves, and the Model page shows SE down.
- When a channel is driven by an EdgeTX Switcher button, its range presses that button.
- When no control can give the value asked for, the channel is **forced**: this is written under the range and on the Model page, until the model changes it or until **Reset**.

Without an EdgeTX model, the **Armed** switch and the ranges act on the screen alone.

Click **EDIT** to change the settings.

### The sticks and their LEDs

Some radios have a ring of LEDs around each stick. EdgeTX lights them with Lua scripts stored in `/SCRIPTS/RGBLED/`, started by the **RGB leds** special functions of the model or of the radio: fixed colour, rainbow, moving dot, light that follows the stick…

![TEST: the sticks and their LEDs, on each side of Reset](img/editor_leds.jpg)

- **Buttons page**: when the radio has these LEDs and the model uses them, a stick is drawn on each side of **Reset**.
- **Model page**, **TEST** part: the two sticks are always drawn, with their trims; the ring lights up if the radio has one.
- **The real scripts run**, those of the project, 20 times a second as on the radio. When a button triggers another special function, the light changes at once. When the project does not have this folder, the editor uses the scripts supplied with EdgeTX.
- **Moving a stick**: drag its drawing; at the edge of the ring, it is at the end of its travel. Double-click or double tap: back to the centre. The sliders of the Model page and the channels follow.
- A script that is not on the SD card, or that stops on an error, is named under the sticks.

Radios for which EdgeTX gives the place of the LEDs: RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. On the Jumper T15 Pro, T18-H7 and T22, EdgeTX drives a single colour for the whole: the ring is plain. The rings are sometimes optional: the editor shows what the model asks for, not what is fitted on your radio. The colours were compared with those of the EdgeTX 2.12.5 firmware compiled from its sources, over more than 6000 cycles, with the 21 scripts of EdgeTX.

### The beeps

The **Beeps** loudspeaker, to the right of the **Armed** switch on the Buttons and Model pages, is grey at rest. It lights up once per beep: two quick flashes for a double beep, three for a triple one. The beep is heard at the same time, with the pitch and the length of the radio.

| What beeps | Details |
| --- | --- |
| **Mix warning** (Warning 1, 2 or 3 of a mix line) | 1, 2 or 3 beeps every 4 seconds while the line acts |
| **Play sound** functions | The 16 sounds of EdgeTX, with their repeat |
| **Trims** | At each step, at the centre and at the end; a trim turned off does not beep |
| **Sticks and pots at the centre** | If they are chosen in **Center beep**, in the model settings on the radio |
| **Timers** | Countdown and end; the timers run in TEST, and a **Timer** zone of the top bar shows their value |

- **Why this beep?** Hover over the loudspeaker, or touch it: the last beep is explained, for example “mix warning, CH8 BUZZER (1 beep)”.
- When the project has a voice file for an event (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav`…), the radio plays it instead of the beep: so does the editor.
- **Loudspeaker crossed out**: the **Beeps** setting of the radio is on “none” or on “alerts only” (**Radio settings** part).
- The sound is turned off in the tool settings; the loudspeaker still lights up.
- Not simulated: the alerts of the radio (battery, telemetry lost, checks at power on), the beep of the keys and of the screen, and the vibrations.

The beeps and the timers were compared with the EdgeTX 2.12.5 firmware compiled from its sources: more than 340,000 beeps identical, at the same instant.

### The real radio

> ⚠️ **Experimental**: this mode is recent. It has been tried with a RadioMaster TX15 MAX.

Plugged in by USB, your radio can drive the test: you move its sticks and its switches, and the Buttons and Model pages follow. There is nothing to install.

1. Open your model in the editor and choose **TEST**.
2. Plug in the radio, turned on, by USB. On the radio, choose **USB Joystick (HID)**. A radio has only one mode per plug-in: after Storage mode, unplug it and plug it in again.
3. On the radio, choose the same model, then move a stick. The **Radio** switch, to the right of **Beeps**, turns on by itself and a green line names the radio.

> ⚠️ **The radio keeps transmitting.** Leave the drone or the plane off, or remove its propellers.

![TEST: the real radio drives, a button the radio does not report has a dotted number](img/editor_usb.jpg)

In this mode, an EdgeTX radio only sends its channels. From the model, the editor finds the controls that produce them:

| The radio sends | The editor finds |
| --- | --- |
| **CH1 to CH8**: their value, from −100 to +100 % | The position of the sticks and pots, the switches and the buttons that give this value |
| **CH9 to CH32**: only “above zero” or not | The switch or the button that takes the channel from one side to the other |
| Nothing else: neither the page shown, nor the press on SW1 to SW6, nor the trims | A button or a switch is found by the channel it changes; when it changes none, it is clicked in the editor |

- **Dotted number** under a key: the radio does not report this button, because no value received changes when it is pressed. Click it in the editor.
- **What the radio tells of each control**: written under the pots and the switches of the **Model** page, and summed up behind **Details**. Examples: “reported only when it passes −90 % (CH12)” for a pot used only as a threshold, whose position the radio does not send; “reported only with SF” for a combination; “not reported by the radio” for a control that no channel depends on.
- **Footer menu**: it also opens in the editor if its switch changes a channel by itself. Otherwise, use the **Footer** switch of the editor. Its ◀ ▶ buttons change no channel: the radio does not report them.
- **Last gesture received**: the green line says what the editor has just found, for example “SE↓ + SF (CH5)”. When several controls give the same value, it chooses the simplest gesture.
- **Not received yet**: on some devices, a channel only arrives once it has moved. Move each stick and each switch once.
- **Forced value**: no control of the model gives the value received. Check that the radio is on the same model, with the same settings.
- **Sounds**: the radio plays its announcements and its beeps, and the editor plays its own. When the radio is plugged in, nothing is played for the controls already moved on it. To silence the editor, turn off **Play the announcements and the beeps in the editor too** in **Details**; the **Beeps** loudspeaker still lights up.
- **Pages**: a trim or a key that turns the pages on the radio does not turn those of the editor, because the radio does not send it. Turn them in the editor, with the arrows or the trims of the Model page. When the editor recognises a button pressed on the radio, it shows the page of this button.
- **Take over again**: turn off the **Radio** switch. While it is on, a control that the radio holds cannot be moved in the editor.

It takes Chrome or Edge on a computer, or Chrome 156 (or later) on Android. On iPhone and iPad, a browser does not receive the radio. The USB joystick of the model must be in **Classic** mode, the starting setting of EdgeTX.

Checked with the USB reports computed by the EdgeTX 2.12.5 firmware compiled from its sources, read as Chrome on Windows and Chrome on Android do: 216 gestures on a quad, a tiny whoop, a flying wing, a glider and a helicopter, all found.

## EDIT mode

In **EDIT** mode (in red), click what you want to change: its settings open on the right. The preview follows each change. Over the screen and the keys, the mouse pointer is a pencil in EDIT and a hand in TEST. This switch is in the top bar, at the same place as Write / Read on the Model page; on a phone, it is **E** / **T**.

![EDIT mode: settings of the button SW2](img/editor_edit.jpg)

### Pages

Click a page in the left column. On the right, you set its name, its title, the number of buttons per row, its group indicators and its sound. The buttons **Earlier**, **Later**, **Duplicate** and **Delete** move, copy or remove the page.

When you add a second page and nothing turns the pages yet, the editor adds the two arrows to the Footer menu (hold SF, then SW1 or SW6) and says so. No trim is ever taken without you choosing it.

**With the mouse or a finger**, drag a thumbnail (with a finger: long press, then drag):

- onto another page: both pages are framed in red, linked by a ⇄ arrow; on release, the editor offers to **swap** them, to **only move** the page, or to **duplicate** it after the target page;
- onto **Add a page**: a **+** appears with “Duplicate at the end”; on release, the page is copied at the end, without a question;
- with **Ctrl** (Option on a Mac), a **+** appears: on release, the editor offers at once to **duplicate** the page after the target page.

When the finger or the mouse nears an end of the list of pages, the list scrolls by itself, faster near the edge; it stops as soon as you move away. The list stays where it is when you change something or another page opens.

A copy of a page does not take the outputs of the buttons (logical switches, global variables), which would act twice: set them on the copy.

**Take pages from…**, under the list, copies pages of another configuration (a file of the project or another file). Tick the pages: they come after yours. An option also takes its general settings, its Footer menu and its status table. The outputs take numbers free here and in the EdgeTX model; the changed numbers are shown.

### Buttons

Click a key or a cell of the screen. You set:

- the **displayed text**, or a **pictogram**;
- the **announcement**, to hear with ▶ (see [Announcements](#announcements));
- **what the button drives**: a logical switch or a global variable. The number offered is free in the settings and in the EdgeTX model. Just below, the **Channel** line tells which channel of the model it drives and the value sent, with a button to choose or change it (see [Link the buttons to the channels](#link-the-buttons-to-the-channels));
- the **colours** when it is on and when it is off;
- **blinking**, the text when it is off and the state at power-on;
- an **information window**: a text shown on top of everything on each press, while the button acts, with the EdgeTX Switcher version number in small. Its duration is set in the general settings (3 s by default). In TEST, it shows as on the radio. In the shipped file, the gear of the Footer menu has one: it is the simple way to see the installed version on the radio.

To drive the same function from two places (two pages, or a page and the Footer menu), give two buttons outside any group exactly the same outputs: they become **linked buttons** and share a single state, in TEST as on the radio.

### Groups

Above the screen, the keys of a same group are gathered in a **bubble**. Two ways to make a group:

- **the handles**: when the pointer is over the row, or when the bubble is chosen (touch one of its keys), a thin handle appears at each end, the edge of the row included. Stretch it outwards to add a neighbouring button, inwards to remove one (for example, the right handle of a group SW4–SW6 pulled onto SW5 leaves SW6 alone). On a phone, the handles sit under the row, tied to the edge of the bubble by a fine dotted line;
- **a long press** on a key: a ring fills around it. Once closed, touch the neighbouring keys to add them to the group or take them out. A **green check** marks the starting key: touch it, or press Enter, to confirm. Esc cancels the whole grouping in progress.

The type of the group, RADIO or EXCLUSIVE, is chosen in its settings.

**The setting belongs to the group, the value to the button.** When the model is open, what the group drives is written on its bubble (for example “Throttle limit”), and the value of each button is written under it (60 %, 80 %, PIDMIN…). It is the name given to its line in the model when it has one, else the value itself. Touch a value to change it with a slider; the same slider is in **Connect**. When the group is a choice (a tuning profile, for example), there is no slider: the window offers the names, and the button that had the chosen name receives the other one; the name is changed in the same place, and the exact value is under the advanced settings. The gestures on the bubble are enough:

- a button **added** to a group takes its setting, with a proposed value between those that already exist;
- a button **taken out** of a group drives nothing any more: its bubble is dotted, it is ready to be connected. Put back in the group, it gets its value back, even after the editor was closed: the value is kept on this device, not in the file;
- a button **moved** from one group to another leaves the old setting and takes the new one;
- single buttons **put together** each keep what they drove; only one is on at a time.

A message says what has changed; **Undo** takes the gesture back at once, buttons and model together. A setting made by hand in too particular a way is not modified: the added button stays free, and the editor says so.

### Footer menu, status table and general settings

The tabs at the top of the right column open:

- **Footer** (footer menu): its buttons, the controls that show it and the length of the pulses;
- **Status** (status table): its cells, the channels watched, the text of each value and the confirmation by telemetry;
- **Global** (general settings): the language, the controls that turn pages, the announcements, the colours, the in-flight lock, touch mode and the 6-position selector.

In the general settings and the status table, the keys of the current page stay shown with their bubbles, as for the Footer menu. Touch one to edit it: its page opens, with that key chosen. Only the **Footer** switch, above the keys (or the control that shows it), shows or hides this menu in the preview: changing the tab or the page does not change it.

A **Default value** link puts a setting back to its original value.

### Confirmation by telemetry

The drone can confirm that the requested state is really its own: a small green tick appears in the cell of the status table, or a small red cross with an announcement if it does not confirm it. The principle, what the drone can confirm and what is needed on the drone and ELRS side are described in the manual of the script, part [Confirmation by telemetry](MANUAL.md#confirmation-by-telemetry).

![Status tab: confirmation by telemetry](img/editor_telemetry.jpg)

In the **Status** tab, turn on **Check the real state of the drone**. The editor recognises arming and the flight mode from your cells and from the lock, and prepares their check. You then set, if needed:

- the **common failure announcement**: “Telemetry failure”, supplied, or one of yours;
- the **common delay**: the time given to the drone to answer, from 0.5 to 20 seconds (5 seconds at the start);
- for **each checked channel**: the expected answer for each value (Armed, Disarmed, Angle mode…), an announcement and a delay of its own, and the sensor to read. `FM` gives the flight mode; another sensor of the drone gives a number. The sensors of the **radio link** (`RQly`, `TPWR`, `1RSS`…) are apart in the list: they say nothing about the drone;
- **Add a channel…**: a channel without a cell can be checked too; the announcement is then the only sign.

The same settings are also in each cell, under its values. When a value or the channel of the cell changes, the check follows. If nothing can be checked (turtle mode, buzzer, video power or PIT mode with Betaflight), the editor says so.

For the flight mode to come back more often with Betaflight, switch off the measurements you do not use. In its CLI: `set telemetry_disabled_pitch = ON`, `set telemetry_disabled_roll = ON`, `set telemetry_disabled_heading = ON`, `set telemetry_disabled_altitude = ON`, then `save`.

When the `FM` sensor is missing from the EdgeTX model, it is added at the save, like the other settings EdgeTX Switcher needs.

**In TEST**, a drone is simulated under the screen, and in the TEST part of the Model page: on or off, and for each checked channel, confirms or does not confirm. The delay, the cross and the announcement are those of the radio.

### Copying a button or a cell

A button can be copied to another key, on the same page, on another page or in the Footer menu. A cell of the status table can be copied to another cell.

1. **Long press** the key, or the button or the cell on the screen: a red ring fills.
2. **Drag** without lifting your finger: the source is framed in red and a red arrow follows the gesture. The target is framed with red dashes, with its name.
3. For another page, stay a moment on its thumbnail: it opens (near an end, the list of pages scrolls by itself). For the Footer menu, stay a moment on its button at the top of the column.
4. **Release** on the target: the copy is shown with its values (text, announcement, colours), which you can change. The target may be empty or already filled: the new values apply.
5. **Enter** or **Copy** confirms; **Esc** or **Cancel** gives up.

In the copy window, nothing is typed as code:
- **the text** is typed, or replaced by a pictogram with **Pictogram…**;
- **the colours** are chosen in the palette;
- **what the button drives** starts empty. Add outputs with **+ Logical switch** or **+ Global variable** (a free number is offered), or click **Take those of the copied button**. Without an output, the button drives nothing.

The copy keeps the type of the copied button as far as possible:
- in the Footer menu, the target key **takes the type of the copied button**: momentary (MOMENTARY) or not;
- a page has no momentary button: a momentary button copied onto a page becomes a normal button there;
- an option that cannot apply there is left out, and the window says so (for example TEXT_OFF on a key of a group);
- the **padlock** (LOCK option) moves to the target key when it can hold it (single button): it is removed from the original button, as there is only one padlock. Otherwise it stays on the original button.

**Copy** is only greyed out for a copy that really cannot work, for example two buttons of the same group with the same outputs. The problem is shown in red.

On a key of a page, releasing without dragging after the ring starts grouping (see “Groups”).

### Undoing a change

The **Undo** and **Redo** buttons, at the top, go back or forward, change by change. They are the same on the Buttons page and on the Model page, in the order you worked: each step opens the page and the part where the change was made, and names it. They also work after a save: the set is then to be saved again. Opening another project or another model empties this list; the earlier versions stay in **History**.

## Announcements

Under the **Announcement** field of a button, the editor shows the state of the sound file in the project:

- ✓ and its format, when the radio reads it;
- ⚠ when it is missing from the project;
- ⚠ when the radio does not read its format, with a **Convert…** link.

The radio reads WAV files in mono, PCM 16 bits at 8, 16 or 32 kHz, or A-law or µ-law at 8 kHz.

**Choose a sound…** opens a file of the computer: WAV, MP3, M4A or any format the browser can read.

1. If the radio does not read this format, the sound is converted to WAV mono 16 bits at 32 kHz. Listen to the result before copying it.
2. The name offered is cleaned: letters without accents, digits, `_` and `-`. The full path is 42 characters at most.
3. **Copy into /SOUNDS/…** writes the file into the announcement folder of the structure, then reads it back. An existing file is never replaced without your agreement.

If the browser cannot write in the project, the sound is downloaded: copy it yourself.

### Making announcements

The **Announcements** page (Model page, Settings group) makes an announcement from a text, with the voice of a folder of announcements.

1. **Choose the folder…**: a folder of your device with the announcements of one voice only, about ten if possible. It must be outside the project and the radio, so that the trials weigh on neither. Without a voice of your own, take **The free voice supplied**; the folder then only receives what you make.
2. **Analyse the voice**: the first time, the voice engine of the language is downloaded (86 to 200 MB), then kept on your device. Press this button again when the content of the folder changes.
3. Write the **Name of the announcement** (8 characters at most), then, in **Pronounced**, what it must say. Press **Make 3 takes**. Listen to them; **Make 3 new takes** gives others. Set the pauses, the pitch, the speed and the volume if needed.
4. **Keep take** saves the file in the folder. The takes you do not keep are written nowhere.

- “/” or a comma marks a pause; a word in CAPITALS is stressed;
- what you write in **Pronounced** is said as it is: write numbers and initials the way they sound. **Automatic** proposes a text from the name;
- **Copy part of an announcement** keeps a part of an existing announcement, so that “OSD 2” and “OSD 3” begin exactly like “OSD 1”. Choose the announcement in the folder: the first time, the editor asks what it says. Write every word you hear, this is how it cuts at the right place. Its text appears in **Pronounced**, all selected: reduce the selection with the two handles and change the rest. The selected part is taken as it is. If the join can be heard, adjust **Start of the part kept** and **End of the part kept**, by the step of your choice.

To give the announcement to a button: **My announcements…**, beside **Choose a sound…**. Only the announcement you choose is copied into the project.

> ⚠️ Use only your own voice, a free voice, or the voice of a person who has agreed, and do not share announcements without this right.

It works in English, French, German, Italian, Portuguese and Spanish. It needs the installed application or the official page. On iPhone, iPad and Firefox, the announcements stay in the application: **Add announcements…** and **Export (zip)** replace the folder. Allow a few seconds per take, more on a phone.

## Touch mode and the top bar

In **General settings > Touch mode**, turn on touching the cells (`TOUCH = ON`) and, if you wish, the trims drawn by the widget (`TRIMS = ON`). Touch mode is offered for radios with a touch screen.

The **Bar** tab (top bar) is always there. Its **Touch mode (TOUCH)** switch, at the top, turns touch mode on or off; with touch mode off, the tab explains that the virtual bar is not used. With touch mode on, it lets you set:

- a gauge shows the room used on the width of the bar;
- each zone has its width (− and +), its place (← and →) and its settings;
- **Add a zone** places a new one: page, time, radio state, value, timer, text, state of a switch;
- **Import from the model (.yml)** takes over the real top bar of an EdgeTX model (`.yml`). Widgets the bar cannot reproduce become text zones, flagged.

In TEST, the preview shows the touch-mode view; a click on a “state of a switch” zone changes its state, a click on the page zone turns the page.

## Radios with a 6-position selector

> ⚠️ **Experimental**: this mode has not been tried on a real radio yet.

For the TX16S MK II and MK I, T16 and T18, choose your radio in the list. In **General settings > 6-position selector**, turn on **The 6 positions are the buttons**:

- the source of the selector is usually `6POS`;
- the “apply the position” switch is optional, for example `SH_`;
- each page has only one RADIO group, without Footer menu or padlock; the editor flags any difference.

In TEST, the keys stand for the six positions. Choosing the position already in place does nothing, as on the radio. The LED of the position is lit in white, a yellow marker shows the position when it is not the active button, and the **Apply the position** button simulates the `SIXPOS_APPLY` switch.

Profiles take this selector into account: one group of choices per page, no single button.

## Checking

At the top, the ✅ indicator confirms that the radio will accept the file. If not, it shows the number of errors: click it to see them. The messages are those of the radio, in the language of the file. Points “to check” do not prevent saving.

The number is the one of the whole set, the same on the Buttons page and on the Model page. The panel details the page shown; a line (“Model page: …” or “Buttons page: …”) leads to the points of the other one.

When the set has an EdgeTX model, the panel also shows its state:

- ready, or the number of settings that will be completed when saving;
- settings made by hand that get in the way, on the button concerned, for example a logical switch set to AND;
- the resources of the model: logical switches used out of 64, global variables used, with a warning near the limits.

## The project

The editor always works on **one project**, with everything that goes together for a model:

| Part | File on the card |
| --- | --- |
| EdgeTX Switcher (script and widget) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/`, `/WIDGETS/SwAudio/` |
| The EdgeTX Switcher settings | `/SCRIPTS/SWPAGE/<model>.txt` |
| The EdgeTX model | `/MODELS/<file>.yml`, the one that has the name of the model |
| The radio settings | `/RADIO/radio.yml` |
| The files used | the picture of the model (`/IMAGES/`), the announcements of the buttons and of the special functions (`/SOUNDS/`), the scripts of the special functions, LEDs and mixes with the sounds they name and the files they open, the Lua widgets of the screens |

The project is recalled at the top of both menus, with the state “everything is saved” or “changes not saved”.

Three simple rules:

- **Save** writes everything into the project;
- **Export a copy to…** writes everything elsewhere, for example to the radio: the project does not change;
- **Update from the radio** takes the set of the radio and writes it into the project at once: nothing is left to save afterwards.

So nothing is ever copied by halves: after a copy, the radio has exactly what the editor shows.

**If a part is missing.** A project is never opened by halves. If the model has no settings yet, or if the structure has no EdgeTX model, the editor offers to make what is missing (see [New model](#new-model)), or to leave.

**Several models.** The model selected on the radio opens. In the **Project** menu, **Change model** opens another one of the same project, and **New model** adds one.

**While reading or writing**, a window stays in front:
- when reading, it says that nothing is written;
- when writing, a red banner reminds **“Do not unplug the radio and do not close this page.”**; the file being written and its number are shown, with a progress bar; the rest of the tool is blocked;
- at the end, the result stays until **OK** (or Enter): number of files written and read back, folder of the backups, and the reminder to eject the radio before unplugging it. On a failure, the same window says exactly where the files stand: nothing was written, everything was put back as it was, or, if the radio was unplugged, which ones are still to be put back (see [If a writing is interrupted](#if-a-writing-is-interrupted)).

![The writing window on the radio](img/editor_busy.jpg)

### Without access to folders

Safari and Firefox give no access to the folders of the device. The editor then reads the files you show it, a folder or a complete backup, and keeps the project inside the application. **Save** writes into this project. To take its files out, make a **Complete backup (.tar.gz)**.

> ⚠️ Clearing the data of the browser also deletes these projects: make complete backups. This way of working has never been tried on a real iPhone or iPad; if something does not work, report it.

## The Project menu

The **Project** button of the top bar:

![The Project menu](img/editor_open.jpg)

| Choice | Effect |
| --- | --- |
| **Change model** | Opens another model of the project. This choice is shown only if the project has several EdgeTX models. |
| **New model** | Adds a model to the project, with its settings (see [below](#new-model)). |
| **Change project** | Opens a project the editor already knows, or another folder. |
| **New project** | Makes a project from the radio, a folder or a backup (see [First steps](#first-steps)). |
| **Update from the radio** | Takes the set again as it is in the radio plugged in by USB. |
| **History** | Goes back to an earlier version of the settings, of the model or of the files of the project (see [Histories](#histories)). |

If changes are not saved, the editor first asks what to do with them.

**Before an update from the radio**, the editor shows what changes, line by line: settings, model (with the parts that change), radio settings (each setting that changes, in words: current value → new value), files used. A part missing from the radio is kept. The set is then written into the project at once, as with **Save**: copy of what is replaced, read again, and the previous version stays in the history. If the radio has no model of this name, nothing is mixed: the editor offers to make a new project.

### New model

Give the model a name, then choose its starting point:

| Starting point | Result |
| --- | --- |
| **Copy a model** | The same EdgeTX model and the same settings under another name: a second drone with the same settings, for example. The original does not change. |
| A profile | Pages of buttons ready to be linked to the channels. The mixes of a wing, a plane or a VTOL are still to be made. |
| **Empty** | Four sticks on four channels, buttons to define. |

The RF module of a model of the project is taken over. The receiver number is set on the radio: with the ELRS “Model Match”, give each craft its own.

**Rename a model.** Touch the pencil beside its name. The EdgeTX model and its settings change name together; your changes are saved first.

## Save or export

The **Save · Export** button offers three choices. An orange dot on this button means changes not saved yet, in the buttons as in the model.

![The Save · Export menu](img/editor_export.jpg)

| Choice | Effect |
| --- | --- |
| **Save** (Ctrl+S) | Writes the whole set into the project. |
| **Export a copy to…** (Ctrl+Shift+S) | Writes the whole set to the radio plugged in by USB, or into another folder. The recent places are proposed; the pencil renames them, the cross forgets them. The project does not change. |
| **Complete backup (.tar.gz)** | Makes a single file with the whole structure of the project: all the models, sounds, pictures and scripts. To restore it: **Project > New project > Complete backup…**. A backup of an older version, or a Companion backup (`.etx`), does not hold the whole structure: the editor then asks for the radio or the folder that completes it. |

**Before writing**, the editor:

1. **checks on the Internet that it is up to date.** If a newer version exists, it offers to update first: the page reloads and your work comes back as it was, changes included. Without a connection, it writes anyway and says so (“version not checked”);
2. **compares each part** with the destination and shows one line per part: EdgeTX Switcher (already up to date, installed, or updated from one version to the other), settings file, model (with the parts that change and what EdgeTX Switcher completes there), radio settings, files used (new, replaced, same). If everything is already the same, nothing is written, and it is said.
3. **reads the settings of the radio** you chose and checks that EdgeTX Switcher will work on it (see [Installing EdgeTX Switcher on the radio](#installing-edgetx-switcher-on-the-radio)).

**Writing rules:**

- the model of the destination is the one that has the same name. If it is not there, the editor asks whether to **add** it (the models already there do not change) or to **replace** a model you choose: the former model and its settings are kept in the automatic copy;
- the radio settings are never copied onto a radio of another type (for example those of a TX15 onto a TX16S): it is said, and those of the destination stay;
- **what belongs to one radio always stays there**: stick calibration, battery voltage, internal module and selected model are never replaced with those of another radio. If the destination has no `radio.yml` yet, the calibration written is that of the editor: this is said, and it must be checked on the radio;
- **the settings the flight depends on are pointed out** when they change: arming (and everything that drives it), throttle, sticks, trims, radio module, special functions acting on the channels, start-up warnings. Check them on the ground, propellers off;
- EdgeTX Switcher needs EdgeTX 2.12 or newer: on an older radio, nothing is written, and it is said;
- a file used but not found (sound, picture, script, theme) is named before writing;
- the radio settings are compared setting by setting. When they are the same and only the file is written another way (for example by Companion), nothing is written. When the destination has settings the editor does not know (a background, a start-up announcement changed on the radio), each one is shown in words, and you choose: **Replace with the settings of the editor** or **Keep the settings of the destination**. Nothing is chosen in advance: the writing waits for your choice. The changes made in the editor itself (Radio settings part) are written without a question;
- before writing, the replaced files are put in a `.zip` archive of `/SCRIPTS/SWPAGE/BACKUP/` on the destination (the last 5 are kept);
- a file that changed since the list was shown (by the radio or Companion) is never overwritten: nothing is written, and the saving is to be started again;
- each file is read back after writing; on a failure, every file is put back as it was;
- a folder not recognised as an EdgeTX card can be used anyway: it is taken as the root.

![The confirmation of a copy to the radio](img/editor_copy.jpg)

Then eject the card and **restart the radio** or select the model again.

### Installing EdgeTX Switcher on the radio

The editor does the whole installation: there is nothing to set on the radio. The first time, the confirmation window has an **On the radio** part:

![The “On the radio” part: the screen of the buttons and the top bar](img/install_editor.png)

- **Screen of the buttons**: a screen is added for the buttons, after yours. Touch another number to put it elsewhere: your screens keep their content, and those that follow move one number up.
- **Top bar**: the page indicator and the AUDIO ON / OFF indicator, ticked in advance, take one place each. If there is not enough room, the window says how many places are needed and how many are free: touch an item of the bar to remove it, or untick an indicator. The item removed is noted under the bar; touch it to put it back.

**What the editor puts right by itself**, and says: a screen of the buttons that is not set right, a special function that is disabled, special functions switched off on the radio, the start-up warnings on SW1 to SW6.

**What prevents the installation** is shown under **To put right before the installation**, and nothing is written to the radio:

- the radio is older than EdgeTX 2.12, or unknown to EdgeTX Switcher;
- the model already has 10 screens, or no free special function left;
- a logical switch needed by a button is set otherwise by hand.

In these cases, you can still save into the project.

**At the end of the copy**, the editor says which model to choose on the radio and which screen has your buttons.

### If a writing is interrupted

Cable unplugged, battery empty, app closed: if a writing stops half way, the editor sees it the next time this project is opened, or when this radio is chosen again. It names the files concerned and offers **Put back as before**, from the automatic copy. Do not fly with this radio until this is done.

**Without access to folders** (iPhone, iPad, Firefox): the editor cannot write to the radio. Use **Complete backup (.tar.gz)**, then copy its content to the SD card.

> ⚠️ After each change, try every button on the radio, props off.

## The EdgeTX model

The model file (`/MODELS/*.yml`) holds settings that EdgeTX Switcher needs. The editor completes them, in the models that carry the name of the file:

| Setting | What is written |
| --- | --- |
| Buttons SW1 to SW6 | 2POS, no group, colours driven by the script (Allow Lua override). |
| Logical switches of the outputs | Created if missing: Sticky, Persistent. |
| Logical switch of the lock (`LOCK_TOUCH`) | Created if missing: Sticky, not persistent. |
| Special functions | “Run the script swpage” and “No Touch” during the lock, if missing; turned back on if they are disabled. |
| `FM` sensor (flight mode) | Added if missing, when the confirmation by telemetry reads it and the module is ELRS or Crossfire. |
| Trims named in the file (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` of the Footer menu) | Disabled in the flight modes, so that they no longer offset the stick at each press. The confirmation flags it in orange, with the name of the trim. On a plane, a glider or a helicopter, choose the arrows of the Footer menu instead. **A trim that no line names is never touched**: it stays for flying. |
| Screen of the buttons | Added if missing, then set: Full screen with the top bar only, or App mode in touch mode. |
| Top bar | The indicators you ticked at the installation. |
| Start-up warnings | SW1 to SW6 are no longer expected in a position: it is EdgeTX Switcher that puts back the state of the buttons. |

**Rules:**

- only these settings change; the rest of the file stays exactly as it is;
- a setting made by hand is never changed: a logical switch used otherwise, for example, is flagged and left as it is;
- the file is read back after the change; at the slightest doubt, it is not written;
- only models of EdgeTX versions 2.10 to 2.12 are written; the others are left as they are, with a message.

These settings are made at each save and each copy, in the model of the set.

The files written by Companion (texts without quotes, settings of another radio) are read, changed and written normally: the radio reads them without trouble.

> ⚠️ **With EdgeTX Companion**: writing an old copy of the model to the radio erases these settings. Read the radio in Companion first, or import it into the editor.

## Connect a button to a need

The **Connect** part of the Model page shows the radio, what each control does, and the cables between the two. It saves you from making logical switches yourself: you choose a control, then what it must do; the editor writes the logical switches, mixes, inputs, special functions or timer needed. They are ordinary EdgeTX settings, readable on the radio and in Companion.

![Connect: the radio, the settings of the model and the cables between them](img/editor_wire.jpg)

### What is shown

**The pages.** Page **0** holds the controls of the radio: switches, momentary buttons, pots, sliders, 6-position selector, trims and LEDs of the sticks. The next pages are those of your buttons: the picture comes closer to the keys and the screen, and only the settings of that page are shown. The radio drawn is the one chosen in the editor; its controls are in their places and move with the test. When the radio has controls at the back (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), a smaller **back view** shows them under the radio: left and right are swapped there, as when the radio is turned over.

**The cables.** Each setting of the model has a colour. The cable of its main control is thick; those of the other controls it needs, of the beeps and of the LEDs are thinner, with their own dashes. Touch a setting, or a control: only the cables concerned remain. **All the links** shows them all.

**The positions.** Under each name, signs say in which position the controls must be: `SB↓ + SF↓` for the turtle mode, `S1 < −90 %` for a pot. **OFF:** before the positions marks a control that switches off instead of on: `OFF: SB− + SF↓` switches off an airmode that is on the rest of the time. When a setting is chosen, these positions also appear on the radio, next to the name of each control.

**The values.** When a setting is chosen, **What each position gives** shows the value sent in µs, the text of the cell of the status table and the announcements, with a button to hear them. When a control is chosen, **Role of each position** says what each of its positions does, for all the settings that use it. The values are computed by the mixer of the model, with the limits and the direction of the output: none is guessed from a name.

**Mute the announcements.** The `MUTE` switch of the settings file has a card of its own. The words “except SC−”, after an announcement or a beep, say in which position it is not heard. A fine cable goes from it to each setting it silences, and **Try it** offers it with the other controls: the result says whether the announcements are allowed or muted.

**This channel is for.** The name of a channel can suit several functions: a channel named `OSD` can choose an OSD profile or hide the OSD. If it sends three values, it chooses a profile. If it only sends two, the editor shows the values and asks you what it does; **This channel is for** changes the answer. This answer is kept on this device, for this model.

**Read** shows everything and changes nothing. **Write** lets you connect and set.

### Connect

**Before you start**, say what the craft is (drone, plane, glider, helicopter, car, boat) and the flight controller (Betaflight, INAV, ArduPilot, Rotorflight, or none): the button on the right of **Sheets to print…** changes it. The list of needs and the texts follow. This choice is kept on this device, for each model. The file `RADIO/radio.yml` is necessary: it gives the type of each switch.

Three ways to connect:

- touch a control, then **Connect … to…** and choose what it must do;
- or **Another need…**, then touch one of the outlined controls, those that suit it; **Choose from a list…** gives the same ones, page by page;
- or drag the cable from a control to a setting.

A need added with **Another need…** stays in sight in Write mode until the editor is closed. It is written in the model only when it is connected; otherwise it goes back to the list. The last ones of the list, under **Your own**, bear the name you give them.

A control dropped on a setting that already has one is never taken without a question: **Both together** (both are needed), or one **instead** of the other.

**Buttons of the pages.** On their page, a group of buttons is connected like a switch. A free key can be chosen too: the editor makes the button, or the group of buttons for a choice with several positions, then connects it. The buttons that switch nothing yet have a dashed outline. **Undo** takes the button and its link back in one go.

**Trims.** Each side of a trim is a momentary button. A trim that still sets the neutral of its stick says so: **Switch off its setting of the neutral** makes it available.

### Set

Under the radio, a sentence says what the link does. **This control gives:** tells whether it switches on or off, and turns it over. The editor recognises it from the texts and announcements of the status table, from the name of the button or of the lines (“OFF”, “CUT”…), then from the value sent. Depending on the control, you choose the position that acts, the option of each position, or the way to press (hold, one press, hold for one second, long press). For a pot, choose the side that acts, **When turned up** or **When turned down**, then the limit; the active zone is drawn.

**Safeties.** A link can act only under conditions: throttle low or at neutral, while holding a momentary button, craft armed or disarmed, link up, another switch in a position, or a telemetry value above or below a figure. The conditions most useful to each need are offered first.

**Sounds, vibration and LEDs.** For each state of the setting: 1, 2 or 3 repeated beeps, an announcement of the SD card, a sound of the radio, a vibration or a colour of the LEDs. They follow the setting: when its control changes, they change with it; when the link is removed, they are taken away.

**Try it.** The **Try it** frame holds the controls the setting needs. It shows the result and, when nothing happens, the reason (“Refused: the throttle is not low”). For a throttle limit or a motor cut, it shows the throttle really sent next to the position of the stick: stick at 100 %, 80 % sent. It is the same test as in TEST and on the Buttons page.

**In the flight controller.** A line gives what is left to set: the mode and the range of Betaflight, INAV or Rotorflight (“ARM on AUX 1, from 1500 to 2100”), or the parameters of ArduPilot (`RC7_OPTION`, `FLTMODE1`…).

**Change the control** keeps the channel, the options, the conditions and the sounds. **Disconnect** removes what the link had written. **Undo** goes back one change at a time. Nothing is written to the radio before **Save**.

### Arming

The **Arm** link (or **Enable the motor** for a craft without flight controller) follows four rules:

- it arms when the switch is moved, if all the conditions are met at that moment;
- it never arms by itself when the throttle comes down;
- it does not arm when the radio is switched on with the switch already in the arming position;
- putting the switch back always disarms, at once, without any condition.

These rules were checked with the EdgeTX 2.12.5 firmware. The flight controller keeps its own safeties.

### Settings already in the model

A channel set by hand, on the radio or in Companion, is set here like the others: control, position, limit, conditions, value sent, name, beeps, sounds and LEDs. **Only what you change is modified**, where it is written; all the rest of the model is kept as it is. A logical switch that is used elsewhere too is not touched: the editor makes a copy of it.

For an arming made by hand, the editor tries it and points out the cases where it would arm without the expected gesture. **Correct these points…** writes it according to the four rules above, with the same values, the same name, the same beeps and the same delays, after showing the before and the after. **Name each position…** does the same for a switch sent directly to a channel, such as the flight modes.

The buttons that set a global variable, for example a throttle limit, show the value each one gives, to change on the spot. Wing mixes, curves and flight modes stay in the other parts of the Model page. **See what the editor writes**, or **See the lines of this setting**, leads to each setting.

### The Lua scripts of the model

A model can run other Lua scripts than the one of EdgeTX Switcher, written by you or by someone else: from a **Lua script** special function (`/SCRIPTS/FUNCTIONS/`), or as a mix script (`/SCRIPTS/MIXES/`). The editor reads their files in the set or in the place of work, and tries them in the background: each control of the radio is moved, alone then with another one, and the editor notes what the script says or does.

- **On the card of a setting**, a line gives the announcements of each position: `annonc: ↑ osd1 · − osd2 · ↓ osd3, except SC−`. The table **What each position gives** lets you hear them.
- **On a control**, **Role of each position** names the scripts that use it, what they say and what it stops them from saying.
- **Lua scripts of the model**, lower down, lists the scripts with their special function, and what is wrong: missing file, error and line number, script that never ends, or one script too many (the radio runs nine at most, mix and LED scripts included).
- What a script does with a telemetry measure, the time or a computed value is not detailed: the names of what it reads are given.

These scripts are part of the set: they are saved and copied with the model, like the sounds they name and the files they open. In the **TEST** part, they run and their announcements are heard.

Widgets and tools (**SYS** menu) control nothing in the model: they are not shown here. A script supplied only in its compiled form (`.luac`) cannot be read.

### The sheets to print

**Sheets to print…** puts all the links on one or several A4 landscape sheets, without the radio: a row of controls, what they do, the values sent, the beeps and the sounds; then each page of buttons with the text of its keys. Every link has a number, at both ends.

![A sheet in colour: the controls in the middle, what they do above and below](img/editor_wire_print.jpg)

Choose the pages, then **Colour** or **Shades of grey**. In grey, the links differ by their shade, their thickness, their dashes and a hollow line. **Print** opens the printing of the device; **Save as PDF** puts all the sheets in one vector PDF file: sharp at any size, with texts that can be searched and copied.

### Setting the flight controller

The **Flight controller** part of the Model page gives the settings to enter in Betaflight, INAV, ArduPilot or Rotorflight: the receiver and the order of the channels, each mode with its channel (CH and AUX) and its range, the profiles, then what is set in the radio only. Everything is read in the model.

![Flight controller: the modes of Betaflight, their channels and their ranges](img/editor_fc.jpg)

On each bar, the coloured zone is the range to enter and the black mark is the value sent by the radio. **To check** points out what would cause trouble: two values too close to each other, a mode driven by two channels, a position that matches no known mode.

This page is only read: it changes nothing. **Change** chooses the craft and the flight controller; **Sheets to print…** puts these settings on A4 sheets.

## Link the buttons to the channels

A button drives a logical switch or a global variable; to act on the drone, this output must go out on a **channel**. The editor shows these links and writes them, without going through Companion.

**At the button.** In EDIT, under “What the button drives”, the **Channel** line gives the channel driven and the value sent (for example “CH9: 1500 µs”), or “Acts on nothing in the model” in orange. **Link…** chooses the channel and the value of each state; **Change…** changes or removes them (**Unlink**).

**All at once.** **Link automatically…** offers a free channel for each control that acts on nothing yet. You change a channel or choose “do not link”, then you confirm. This button is offered after a profile is created, in the check panel of the Buttons page, and in the **Buttons and channels** part of the model (in Write).

- The channels offered are free and sent by the module, from CH6 up. **CH5 (AUX1) is never offered**: it is the arming channel with ELRS and most flight controllers.
- A group of choices takes a single channel, with one value per button: −100, 0 and 100 % for three buttons.
- The trim of the stick does not act on these channels.
- A channel set by hand in another way (a throttle limiter, for example) is described, never changed: **See the channel** leads to it.
- The link waits in the editor; **Save** writes it with the whole set.

The **Buttons and channels** part of the model lists each control, page by page, with its channels, its values in µs and its other effects (special functions, flight modes). The values are computed with the mixer of the radio, sticks down, in the middle and up.

**Ranges for the flight controller.** At the bottom of this part, a table gives, for each channel from AUX1 up, the range to enter for each state in the Modes tab of Betaflight or INAV. It points out two states that are too close, and the limits of ELRS: CH5 sends 2 positions; CH6 to CH11 send 6 in Hybrid mode and 64 or more in Wide mode.

![Buttons and channels: each control, its channel and the ranges](img/editor_links.jpg)

## The ground check

The **Ground check** part of the model is a sheet to tick, made from the model itself: sticks and trims, arming (how to arm, what disarms, whether arming is possible with the throttle up), switches and pots, each EdgeTX Switcher button, other channels, loss of signal. Each line gives the expected value in µs.

1. Remove the propellers and open the channel monitor of the radio, or the **Receiver** tab of Betaflight.
2. Do what the line says and compare; tick it if it matches.
3. **Print** gives the sheet on paper.

The ticks are kept for this model, on this device. **When a setting changes, only the lines concerned are to be done again**: they untick and turn orange. The check panel reminds you how far you got. If some changes are not saved yet, the sheet says so: the radio does not have these settings yet.

> ⚠️ The sheet helps not to forget anything; it does not replace the real test on the radio and the drone.

![The ground check sheet](img/editor_ground.jpg)

## Reading a whole EdgeTX model

The **Model** button of the top bar opens the **Model** page: all the settings of an EdgeTX model, in plain words, and the radio settings. On this page, the same button is called **Buttons**: it brings back the button configuration, as it was (Escape too); the open model and its waiting changes stay there.

![Model page: channel CH5 and what drives it](img/editor_model.jpg)

**The model shown** is the one of the set: the EdgeTX model that has the name of the settings file, in the project. Its name and file are shown in the top bar (on a computer) and in the check panel. It is shown **as the save will write it**: what EdgeTX Switcher adds for your buttons (logical switches, script, screen of the widget…) is already there, with the mark “EdgeTX Switcher”. The file `RADIO/radio.yml` of the set gives the type of each switch (2 or 3 positions, momentary) and the name of the pots. To open another model, or to import the one of the radio, use **Project** of the top bar: it is the same menu as on the Buttons page.

**The buttons of the top bar**, visible even at the bottom of the page:

- **Write / Read**, right after the name of the model, a button with two sides; the other buttons are in the same order as on the Buttons page. The mode in force is reduced to its initial: **R** on green in Read, **W** blinking in red in Write. The other side bears the full name of the mode a click chooses. On a phone, only the two initials are shown. In **Read**, nothing can be changed; **Write** lets you change the logical switches, mixes, inputs, outputs, curves, flight modes, global variables, special functions, screens, timers, model settings, modules, sensors and the radio settings (see below);
- **Undo** and **Redo**: the same as on the Buttons page (see [Undoing a change](#undoing-a-change));
- **the check**: a green tick when everything is in order, otherwise the number of points to check. The tip sums up; a click opens the details: points to check (each one leads to its part), file and project, changes waiting, **settings the flight depends on** (stick mode, throttle, arming, module, failsafe, throttle warning), room used and result of the format check.

**The parts**, on the left, are sorted by theme, each with its pictogram; the part shown is on an orange background. On a phone or in a narrow window, they form a band of pictograms to scroll, where only the part shown bears its name.

| Theme | Part | Content |
| --- | --- | --- |
| Try | TEST | The model computed as the radio does, live (see below). |
| | Ground check | The sheet to tick before flying (see [above](#the-ground-check)). |
| Controls | Connect | A control of the radio connected to a need, with no logical switch to handle (see [above](#connect-a-button-to-a-need)). |
| | Buttons and channels | What each EdgeTX Switcher button sends, and the ranges for the flight controller (see [above](#link-the-buttons-to-the-channels)). |
| | Physical switches | Type and start position of each switch; each pot under the radio's name (S1 and S2 on the TX15), its type and what uses it; each trim and its setting in each flight mode. |
| | Logical switches | Each one in a sentence, with its conditions (AND, duration, delay, persistent) and the list of what uses it. |
| Mixing | Inputs | Where each input comes from. |
| | Channels | Each channel with its mixer lines in the radio's order. Under each line, what drives it: logical switches, inputs, global variables, down to the physical switches. Example: CH5 ARM ← L9 (Sticky) ← L8 (SE↓ AND SF↓) ← L16 (Thr < −95). |
| | Outputs | Limits, centre and reversal of each channel. |
| In flight | Flight modes | Switch of each mode and setting of each trim (off, own or from another mode, value). |
| | Variables (GV) | Value of each global variable in each flight mode. |
| | Functions (SF) | What each special function does and what triggers it. |
| Settings | Screens | The main views of the model: layout, widgets, and what EdgeTX shows around them (top bar, flight mode, S1 / S2 sliders, trims). |
| | Model settings | Timers, curves, modules, sensors and settings of the model. |
| | Radio settings | The settings shared by every model, with the theme of the screen. |
| File | Whole file | The complete content of the file, as it is written, with a filter. |
| | File check | The result of the checks. |

The numbers are those of the radio and of Companion: L1 is the first logical switch, CH1 the first channel, GV1 the first global variable, SF1 the first special function, I1 the first input, FM0 the default flight mode. A reference in blue (for example **L9**) leads to the item.

**One change at a time.** An open form (a mix, a theme, a timer…) ends with **Confirm** or **Cancel**. Until then, the other parts are dimmed and nothing else can be done: if you click elsewhere, a message at the top of the page names what is being changed and offers **Confirm** and **Cancel**. When a value is to be corrected, it says so.

![An open form: the message that asks to confirm or to cancel](img/editor_model_wait.jpg)

### TEST

The **TEST** part computes the model as the radio does, every 10 ms: move the sticks (by their slider or by dragging their drawing: one follows the other) and the S1 and S2 pots (double-click to centre), the switches (SA to SF by their type, momentary SF) and the trims. You see each channel live (in % and µs), the EdgeTX Switcher screen, the flight mode, the logical switches that are on and the global variables.

**The same radio as on the Buttons page.** The **Footer**, **Audio**, **Armed** and **[Radio](#the-real-radio)** switches and the **[Beeps](#the-beeps)** loudspeaker are the same as on the Buttons page, and whatever you do on one page shows on the other, announcements included. A setting changed on one side acts at once on the other, without interrupting the test. **All centred** puts the sticks back to the centre; **Reset** starts again as when the model is switched on (persistent logical switches in their saved state, buttons in their start state), on both pages.

**Momentary switches and trims.** SF and the two buttons of each trim (− and +) act while you press. The **padlock** next to them keeps them pressed, to try several controls together; **Release all** frees them all. Showing the Footer menu closes the padlock of the switch that calls it. The trims are named by their place on the radio (T1 right horizontal, T2 right vertical, T3 left vertical, T4 left horizontal) and by their stick. They are drawn at their place: T3 and T2 between the two sticks, T4 and T1 below. Their value, or “off”, shows between the two buttons; a button held repeats as on the radio, and a trim chosen in `PAGE_PREV` / `PAGE_NEXT` turns the page.

**The buttons SW1 to SW6** act through the EdgeTX Switcher pages, as on the radio. The **EdgeTX Switcher** box shows the current page (◀ ▶ to turn the pages) and its six buttons; a press does what the script does: RADIO or EXCLUSIVE groups, momentary buttons, Sticky logical switches toggled, global variables written (active or inactive value), page turned by the counter variable, buttons blocked while the radio is armed (lock). This behaviour was checked against the firmware compiled from its sources (3360 states with the script's calls). Without the settings file of this model, SW1 to SW6 are moved directly, and the tool says so. 

**The Lua scripts** of the model and of the radio run 20 times a second, as on the radio: those of the [LEDs of the sticks](#the-sticks-and-their-leds), of the special functions and of the mixes. Their announcements are heard, and what they change (logical switches, global variables, mix outputs) acts on the test. A missing or faulty script is named under the controls.

![TEST: model armed, channels, screen and logical switches live](img/editor_model_test.jpg)

This computation is the EdgeTX 2.12 firmware's: it was compared, state by state, with the firmware compiled from its sources, on test models that use every function (logical switches, flight modes with fades, global variables, inputs, curves, mixer lines, delays and slow, outputs, Override and Adjust GV functions, timers, beeps, groups of buttons, helicopter swashplate). What a Lua script gets from the radio was compared in the same way: every source, every position, the whole description of two models, 209 calls and 69 announcements. Telemetry and trainer are not simulated (value 0, switch off), except what you ask for in **Simulated telemetry**; the tool says so when the model uses them. Before flying, always check on the ground, propellers off, on the radio itself.

### Editing the logical switches

In **Write** mode (button of the top bar), you can change, add or delete the logical switches of the model. Nothing is written until you confirm the saving.

![Write mode: L16 changed and waiting, L9 being edited](img/editor_model_edit.jpg)

- **Edit** opens the logical switch in plain words: its type (value compared with a threshold, two values compared, two conditions combined, Sticky latch, Edge pulse, Timer blinker, change of a value), then its parts in the radio's words (source, comparison, value, switch, times), “and only if”, the delay, the duration and, for a latch, Persistent. The resulting sentence is shown as you type. **Confirm** is possible only when everything is complete and within the ranges of the radio (a threshold goes from −100 to 100 %, from −150 to 150 % for a channel; the times offered are those the radio can keep: 0.1 s up to 2 s, then 0.5 s up to 60 s, then 1 s up to 175 s).
- **Delete** removes the logical switch; if it is used elsewhere (channel, other logical switch, special function), these users are named before you confirm.
- **+ Add a logical switch** creates one on a free number.
- A confirmed change is **waiting**: the logical switch is marked “changed”, “new” or “deleted”, and every part (Channels, TEST…) already uses it, as does the Buttons page. **Back to the original** puts a logical switch back as in the file; **Drop them all** removes every waiting change of the model and of the radio (**Undo**, at the top, brings them back).
- Logical switches driven by EdgeTX Switcher (latch without trigger) are marked **Lua**: changing them changes how your buttons work. Logical switches using telemetry are changed in Companion or on the radio for now.

The changes wait in the editor, with the reminder “not saved yet”. **View** shows each one before and after, in sentences, with what uses it. **Save** (or Ctrl+S, or the **Save · Export** menu) writes them with the whole set, as for the buttons; **Export a copy to…** writes them with the set to the radio or another copy. The versions of the model, before and after each writing, are kept on this device: **Project** menu, **History**.

Before anything is saved, the changed file is checked: EdgeTX format of the radio respected, file read back identical, each changed logical switch read back as asked, no other setting changed. This writing was checked with the EdgeTX 2.12.5 firmware compiled from its sources: 2850 changes (logical switches, mixes, inputs, outputs, curves, flight modes, global variables, special functions) covering every choice offered, each read and written back by the firmware identical to the byte. Before flying, check on the ground on the radio, propellers off.

### Editing the mixes, inputs, outputs and curves

In **Write** mode (EdgeTX 2.12 models):

![Editing a mixer line of CH1](img/editor_model_mix.jpg)

- **Channels**: each mixer line has **Edit**, **Delete**, **↑** and **↓** (order in the channel); each channel has **+ Add a mix**, and **+ Add a mix** at the top adds a line on the channel of your choice. The form takes the settings of the radio: channel, operation (add, multiply, replace), source (with inversion), weight and offset (value or global variable), curve (differential, expo, function or curve), switch, active modes, trim, delays, slow, warning and name;
- **Inputs**: the same buttons for the lines of each input, **+ New input**; the form adds the name of the input, the side (both, positive or negative) and the trim (none, the stick's, or another one);
- **Outputs**: **Edit** on each channel, or **Set another channel…**: name, minimum, maximum, subtrim, PPM centre (µs), symmetrical subtrim, inverted. The limits follow the “extended limits” setting of the model (100 % or 150 %);
- **Model settings**: **Edit** on each curve, or **+ New curve** (a straight line of 5 points to start with): name, evenly spaced or free points, number of points (2 to 17), smooth, value of each point and, for free points, their position. The curve is drawn as you type. All the curves share 512 points at most, as on the radio.

Only complete values within the ranges of the radio are accepted (“To complete: …” otherwise). A changed channel, input, output or curve is marked “changed”; **Back to the original** puts it back as in the file. The changes wait aside, as for the logical switches: the TEST uses them at once, and **View** shows them before and after.

The mixes, inputs, outputs and curves of an EdgeTX 2.10 or 2.11 model stay read only (this is said).

### Editing the flight modes and the global variables

In **Write** mode (EdgeTX 2.12 models):

- **Flight modes**: **Edit** on each mode, **Delete** (except FM0), or **+ Add a flight mode**. The form follows the radio's settings: name, switch (FM0, the default mode, has none; without a switch, another mode is never active), fade in and fade out (0 to 25 s), and for each trim: off, used as a 3-position switch, own trim of the mode (with its value), or the trim of another mode, with or without an offset of its own. Deleting a mode also clears its values of the global variables;
- **Global variables**: **Edit** on each variable, or **Set another variable…**: name (3 characters), unit (none or %), precision (1 or 0.1), minimum, maximum, value shown on the radio when it changes, and the value in each flight mode: an own value, between the minimum and the maximum, or “= FMn”, the value of another mode.

As for the other parts, a change waits aside, the TEST uses it at once, and **View** shows it before and after.

### Editing the special functions

In **Write** mode (EdgeTX 2.12 models), the **Functions (SF)** part offers **Edit** and **Delete** on each function, and **+ Add a special function** (on the first free number). The form follows the radio's settings:

- the **trigger** (switch, logical switch, flight mode, ON, One; with inversion). The radio does not keep a function without a trigger, so it is required;
- the **function**: all those the radio offers in a model (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), with a sentence saying what it does;
- its **parameters**, with the radio's ranges: channel and value, timer and duration, global variable with its mode (fixed value, value of a source, raw value, another variable, increase / decrease), source, sound, file or script (1 to 8 characters), module, function switch and duration, screen, interval;
- the **repeat** for the functions that have one (once, once except at start-up, every 1 to 60 s; continuously or once for a script);
- **Enabled**: unticked, the function stays in the model without acting.

The functions EdgeTX Switcher keeps itself (its pages script and the touch lock) are not changed here: they are set from the Buttons page. A changed Adjust GV or Override function acts at once in the TEST. The writing of special functions was checked against the EdgeTX 2.12.5 firmware compiled from its sources: 400 changes, every type and every parameter at its limits, read and written back identical by the firmware.

### Switches and pots: start-up and names

In **Write**, the **Physical switches** part lets you choose, for each switch that is not momentary, the **position expected at start-up**: the radio warns when the switch is not there at power on. It also lets you give a **name** of 3 characters to each switch and pot; the radio shows it everywhere, for all the models. The type of a switch (2 or 3 positions, momentary) is set on the radio, because it depends on the part fitted.

### Screens: the room of the EdgeTX Switcher widget

The EdgeTX Switcher widget needs the whole screen: the **Full screen** layout (`1 x 1`) with the top bar only, or **App mode** (touch mode). If the flight mode, the S1 / S2 sliders or the trims are shown on its screen, the zone is smaller and the radio shows “This screen needs a setting”.

- At each save and each copy, the editor puts this screen right: App mode if touch mode is set (`TOUCH = ON`), otherwise Full screen with the top bar only; a screen already in App mode is kept. If the model has no screen for the buttons, it is added (see [Installing EdgeTX Switcher on the radio](#installing-edgetx-switcher-on-the-radio)). The firmware writes this result back identical.
- In the **Screens** part, each screen shows its settings. The screen of the widget appears there as the save will write it; in **Write** mode, **Turn on the touch mode (App mode)** and **Leave the touch mode (1 x 1)** change both the screen of the model and the `TOUCH` setting of the buttons. For the other screens, tick or untick the top bar, flight mode, S1 / S2 sliders, trims and mirror: they are set screen by screen, as in Companion.

### Editing the timers, the model settings, the modules and the sensors

The **Model settings** part shows, in **Write** mode, an **Edit** button on each card:

| Card | What is set |
| --- | --- |
| **Model picture** | a picture of `/IMAGES`, or a photo of the device, cut to 192 × 114 dots and stored with the set. The radio shows it in the list of models. |
| **Timers 1 to 3** | mode (running, throttle above idle, proportional to the throttle, starts at the first activation…), switch, duration (`m:ss`; `0:00` = stopwatch), direction shown, beep every minute, countdown (silent, beeps, voice, with vibration) and its start (5 to 30 s), keep, name. **Delete** stops a timer. |
| **Model settings** | extended limits and trims, trim display and step, throttle trim at idle only, throttle reversed, throttle warning (and its position), telemetry warning, pots warning, jitter filter. |
| **Trainer (model)** | mode (master, student, trainer jack, Bluetooth, external module…), first channel, number of channels. |
| **Low signal alerts** | low and critical alert levels (the critical one must be lower). |
| **Internal / external module** | first channel, number of channels (never beyond CH32), arming by channel 5 (CH5) or by a switch for a CRSF / ELRS module. **Failsafe**: offered only for the modules whose failsafe the radio sends (FrSky, FlySky, multiprotocol module), with one line per channel for chosen positions. **With ELRS or Crossfire, the failsafe is not set in the radio**: it is set in the receiver and in the flight controller (Betaflight). The type of module is chosen on the radio. |
| **Telemetry sensors** | name (4 characters), decimals, recorded in the logs, value kept at power off, filter, automatic offset, positive values only. **Delete** removes a sensor that no longer exists; the radio finds it again at the next discovery if it still exists. |

Only the values the radio can store are accepted; an impossible value is named and **Confirm** stays greyed out. As the other changes, they wait in the editor, the TEST uses them, **View** shows them before and after (only the values that change), and **Save** writes them with the set. Only the lines of the changed values change in the file.

> ⚠️ After a change of arming or failsafe, do a ground check, props off.

### The radio settings

The **Radio settings** part shows the settings of the radio itself (`RADIO/radio.yml`), shared by every model, and the radio (type, EdgeTX version, stick mode, theme, selected model). In **Write** mode:

- **Screen theme**: the colours and the background picture of the radio. Choose a theme of the project (folder `THEMES`), or **Make a theme from a photo…**: a file of the device or a picture of the project, to place and enlarge at the size of the screen, with a name and the colours of an existing theme. The new theme is written with the set;
- **General radio settings**: sound (beeps, main volume, volumes of the beeps, the announcements, the vario and the music, beep length), vibration (mode, strength, length), start-up and language (no announcement at start-up, no vibration at power on and off, announcement language), screen (backlight, screen off after a few seconds), alerts and battery (battery level, inactivity alert, “sound off”, signal and trainer alerts at power off, clock battery), other (time zone, imperial units, owner ID);
- **Trainer (radio)**: for each stick of the master, the student channel that drives it, its action (off, adds, replaces) and its weight.

![Choosing or making the screen theme](img/editor_theme.jpg)

The stick mode and the calibration are set on the radio. The calibration of a radio is never replaced. The changed settings are written with the set, into `RADIO/radio.yml`, with its checksum recomputed: the radio accepts the file when it starts.

**Checked with the firmware.** 2300 changes of these settings, start-up positions, names and picture included (timers, model settings, trainer, alerts, modules, failsafe, sensors, radio settings and radio trainer, every value at its limits) were read and written back by EdgeTX 2.12.5 compiled from its sources: the files are identical to the byte.

**Checks:**

- the file is compared, setting by setting, with the EdgeTX format of the radio (versions 2.10, 2.11 and 2.12, every radio); the result shows in the panel of the check button;
- the file is read then written back with the radio's rules: the result must be identical to the byte;
- the checksum of `RADIO/radio.yml` is recomputed;
- useful remarks are shown: logical switch used but missing, logical switch that uses one computed after it (its effect comes one cycle later, a few milliseconds).

For another EdgeTX version, the content is shown without format check, and this is said.

## Ready-made profiles

The profiles are offered in **New project**, in **New model**, and when a model has no settings yet. There are 15 of them: Betaflight quad, tinywhoop, cinewhoop, GPS long range, INAV plane and flying wing, ArduPilot drone (6 flight modes), classic RC plane, glider, helicopter, car, boat, crawler, camera drone, and an empty profile.

![The profiles](img/editor_profiles.jpg)

One question follows: the arming channel for the lock, and its direction. The pages and buttons are then created:

- each **group of choices** (for example ANGLE, HORIZON, ACRO) drives a **global variable**, with one value per button;
- each **single button** (for example BEEPER) drives a **logical switch**;
- the numbers avoid those the model of the card already uses.

A summary lists the outputs to connect. If the EdgeTX model is in the project, **Link automatically…** sends them to the free channels (see [Link the buttons to the channels](#link-the-buttons-to-the-channels)). Otherwise, in EdgeTX: a mix with source MAX and weight GVn for a global variable, a MAX mix switched by Ln for a logical switch. Then set the ranges in Betaflight, INAV or ArduPilot.

> Up to version 0.12.0, this page advised a mix with *source* GVn at 100 %. That setting only sends about 10 % of the value: if you used it, replace it with a mix with source MAX and weight GVn.

No profile puts arming or motor cut on a screen button: they stay on physical switches.

## Histories

The **Project** menu has a **History** choice, with three ways to go back:

| | |
| --- | --- |
| **EdgeTX Switcher settings** | A dated version of the settings at each opening, each save and each update from the radio. |
| **EdgeTX model** | The model before and after each writing. **Take back** puts it in the editor again (nothing is written before **Save**); **Download** gets it as a file. |
| **Automatic copies** | The files replaced by the last 5 writings into the project, model and radio settings included. Choose a date: the list of files is shown, then **Put these files back** writes them. The present calibration of the radio is kept. |

For the settings:

![The history of a file](img/editor_history.jpg)

- Up to **100 versions** per file are kept, and none is deleted before one year.
- **Load** reopens a version; **Download** gets it as a file.
- Unsaved work is kept as a draft, model and radio settings included, even if the phone closes the app: it is offered at the next opening.

The history is kept on the device, in the browser or app used.

### Changing device

Each device, and each way of opening the editor, keeps its own settings and history. To move them:

1. on the old device: **Project > History > EdgeTX Switcher settings > Export history**, and **Tool settings > Export**;
2. on the new one: import these two files.

Your projects travel with a **Complete backup (.tar.gz)**: on the new device, it is the starting point of a new project.

## The log

The gear ⚙️, at the far right of the top bar, opens a panel over the whole page; it then becomes a cross, which closes it. At the top of the panel: the **language** of the editor, the book 📖 (the manuals on line, in this language) and the wrench 🔧 ([the tool settings](#tool-settings)). At the bottom left: the version of the editor.

In the middle, the **log**: every message of the editor, every question with the chosen answer, and the opened files, dated and read only, the latest at the bottom. Failures are coloured. The last 1,000 lines are kept on the device; **Copy** puts them in the clipboard, **Clear the log** erases them after confirmation.

![The log](img/editor_journal.jpg)

## Quitting

The **✕** of the top bar, on the Buttons page and on the Model page, closes the set that is open and goes back to the welcome screen.

On a computer, the small exit pictogram, at the far right of the top bar, closes the editor. It is not there on a phone or a tablet: Android and iOS keep the app in memory, and their own closing gesture does better.

The editor always asks before closing a set or leaving, even when everything is saved. The Back key of a phone and the cross of the window ask as well. When something is not saved, the question is **Discard the changes?**: **Stay** (the choice offered) keeps you on the page to save; **Quit without saving** closes the editor, and these changes are lost. If the browser does not let the page close itself (an ordinary tab), a message says so: close the tab. When you close the window by its own cross, the question is the one of the browser, whose text cannot be changed.

## Tool settings

The gear ⚙️, at the far right of the top bar, then the wrench 🔧 open the settings of the editor, over the whole page; where the wrench was, an arrow goes back to the panel; on the right, the cross leads to the page where you started. The book 📖 opens the documentation in the same way. They change nothing in the radio file. The help of each part is behind the **?** next to its title. At the bottom, they show the version of the editor and the version of EdgeTX Switcher it installs; the same text shows when hovering the name of the tool, top left, and in the journal. Below them: the address of the official page and **Report a problem** (see [Reporting a problem](#reporting-a-problem)).

The settings are folded by theme. Touch a line to open it; what is chosen is written at its end. The cross at the top right closes the settings window, as every other window.

- **Display**: language, settings shown, large text, help, preview background;
- **Radio and screen sizes**: the radio of the preview, the shape of its keys, the preview on every screen size;
- **Voice announcements**;
- **Project and files**: project folder, text of the file, backup of these settings;
- **Help and documentation**: manuals, guided tour, keyboard shortcuts, log, report of a problem;
- **Tool version**.

| Setting | Role |
| --- | --- |
| 🌐 **Tool language** | Language of the editor: 14 languages, the same as those of the radio script and of the manuals (also from the list at the top right). At the first start, it is the language of the device. Arabic is written from right to left. The language of the radio messages is set in the general settings of the file. |
| 🧩 **Settings shown** | **Full**: every setting. **Simplified**: see [below](#simplified-display). |
| 👓 **Large text**, **Help always visible** | Two switches, for the whole editor. The guided tour and the list of keyboard shortcuts are in **Help and documentation**. |
| 🔘 **Shape of the keys under the screen** | Each shape is shown by its drawing: round, square, rectangles, vertical rectangles, arrows or forks. The **Space in the middle** option leaves a small space between the two halves of the row (3 and 3 buttons, or 2 and 2 on a radio with 4 buttons), for every shape. The example shows the result. Choosing a radio sets the shape and the space as on its buttons, when they are known; you can change them afterwards. |
| 💾 **Project folder** | Where the open project is, and **Change** to open another one. It is also used for the announcements and the background pictures. |
| 🔊 **Voice announcements** | Turns the announcements on in TEST and sets their volume. |
| 🖼️ **Preview background** | At first, the background of the theme chosen in the radio (`RADIO/radio.yml`), read in the `THEMES` folder of the project; if this theme is not there, the picture of EdgeTX, as on the radio. A line says which one is shown. You can choose another picture, or none, to judge how readable the texts are. The pictures of the SD card are read after the settings open, then kept: on a phone, the list may take a few seconds to fill the first time. |
| 📐 **Radio and screen sizes** | The radio of the preview: 20 radios, one per line, sorted by brand. When a project is opened, it is recognised by its settings (`radio.yml`); a TX15 and a TX15 MAX are the same there, your choice is kept. You can choose another radio than the one of the open files, to see how the page looks on it: it is drawn at once, on the Model page too, it stays chosen the next time, and a line gives the way back. The switches that the open files do not have are drawn and named, in grey. **See the preview on every screen size** shows the page on the four EdgeTX screen sizes (drawn only when you open it). |
| 📤 **Saving these settings** | Exports or imports the tool settings, for another device. |
| 🔄 **Tool version** | **Check for an update**: only when you press this button, the editor asks its official page for the number of the latest version; nothing else is sent. If a newer version exists, **Update now** installs it and restarts the editor (your work in progress is kept). An offline copy (zip) points to the download page. |

### Simplified display

The **Simplified** display shows the common settings and folds the others. It is chosen in the tool settings, and stays chosen on this device.

- **Buttons page**: in each frame, the less common settings are under a single line, **Advanced options**. The line names those your file uses; a click opens them.
- **Model page**: ten parts are shown. **More parts** opens the others (logical switches, inputs, mixes, outputs, flight modes, variables, special functions, whole file). A part with a change waiting stays shown.

Nothing is removed or changed in your files, and a point to check in a folded setting opens it.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| Ctrl+S | Save |
| Ctrl+Shift+S | Export a copy to… |
| Ctrl+O | Project menu |
| Ctrl+Z / Ctrl+Y | Undo / redo (Buttons and Model pages) |
| Ctrl+, | Tool settings |
| E / T | EDIT / TEST mode |
| PageUp / PageDown | Previous / next page |
| 1 … 6 | EDIT: choose SW1 to SW6; TEST: press |
| ← → | TEST: previous / next page; on a selected range: previous / next value |
| F | TEST: show the Footer menu |
| V | Open the check |
| H | History |
| Enter | Confirm the grouping in progress |
| Esc | Close, deselect, cancel the grouping in progress |
| ? | List of shortcuts |

On a Mac, Ctrl is the ⌘ key.

## Updating, uninstalling

**Updating the app.** Installed from the editor page, it updates by itself when opened with Internet. Before each writing (Save, Export, Complete backup), it also checks that it is the latest version, and offers the update if needed, without losing your work. To check at once, use **Check for an update** in the tool settings. New versions are on the [download page](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Installed from the zip file: replace `index.html` in the app folder with the new version, start the launcher once, then open the app. Your settings and history are kept.

**Uninstalling.** In the app, open the ⋮ menu then **Uninstall** (on a phone: long press on the icon, then **Uninstall** or **Remove**). If you used the zip file, also delete its folder. Your model files on the radio are not touched.

## Frequently asked questions

**Is an Internet connection needed?** Not to work: the editor works entirely on your device, and the EdgeTX Switcher script it installs is the one it carries. Before writing, it only reads on the Internet the number of its latest version, to update itself if needed; nothing is sent. Without a connection, it writes anyway and says so. The Announcements page also downloads its voice engine, once and at your request; your announcements are not sent.


**My file does not appear on the radio.** Check that it is in `/SCRIPTS/SWPAGE/`, that it has the exact name of the model, then restart the radio.

**“Save” is greyed out.** No project is open: make one, or open one.

**The model of the radio is not the one of the editor.** Use **Project > Update from the radio**: the set of the radio is written into the project at once, which is then the same as the radio.

**The copy to the radio shows a difference on `radio.yml`.** The editor shows each setting that differs. When the radio has newer settings (background, start-up announcement…), choose **Keep the settings of the destination**, or import from the radio first. When only the way the file is written differs, it is said and nothing is written.

**My folder is not recognised.** Choose the root of the card, the one that holds `MODELS` and `SCRIPTS`. On the radio plugged in by USB, it is the drive itself. A project needs a recognised radio structure; for a copy, another folder can be used anyway.

**Where are the old versions replaced on the radio?** In `/SCRIPTS/SWPAGE/BACKUP/` on the card, as `.zip` archives (the last 5). To put them back: **Project > History > Automatic copies**.

**The editor says that a writing did not end.** The radio was unplugged or the app closed during a writing. Choose **Put back as before**, then save again.

**My trims are for flying: can the editor disable them?** No, except those your file names to turn the pages or to show the Footer menu, and the confirmation says so. Up to version 0.12.0, a file without a `PAGE_PREV` / `PAGE_NEXT` line also disabled the aileron trim when saving. To put it back: **Flight modes** part of the model, in Write, **Edit** the mode, then choose “own” for this trim.

**The history has gone.** It belongs to each browser and each way of opening the editor. Open the editor as usual, or import an exported history.

**Can I still change the file by hand?** Yes. The editor keeps your comments and only rewrites the changed lines. The [user manual](MANUAL.md) describes each line of the file.

## Reporting a problem

Problems, questions and ideas are written on the project page, on GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). A free GitHub account is needed. Please write in **English or French**.

1. In the editor, open the gear ⚙️ > 🔧, then **Report a problem**.
2. Press **Copy the information**: the version numbers, the browser and the log are copied. They contain the names of your files and models, nothing else.
3. Press **Open GitHub**, choose the kind of report, describe what you did, what you expected and what happened, then paste the information.

Nothing is ever sent by the editor itself: you choose what you publish. Reports are public, so leave out anything personal. Adding your settings file (`/SCRIPTS/SWPAGE/<model>.txt`) or a screen photo often helps.

## Version history

| Version | Changes |
| --- | --- |
| 0.26.3 | **Announcements**: on a small screen with large text, the text of a button goes to the next line instead of overflowing. |
| 0.26.2 | **Announcements**: the name of the announcement comes first; **Pronounced** is said as it is. **Copy part of an announcement** asks only once what the chosen announcement says, then shows its text, all selected. The start and the end of the part kept can be moved further, by the step of your choice. A take that lost its start is made again by itself. |
| 0.26.1 | **Announcements**: **Copy part of an announcement** keeps the chosen part of an existing announcement as it is, and says only the rest; its two ends can be adjusted. Names are limited to 8 characters. **Export**: the EdgeTX version shown is the one of the radio's firmware, no longer the one of the files of the SD card. |
| 0.26.0 | **Announcements**: a page makes announcements from a text, with the voice of a folder of announcements or a free voice supplied; pauses, stress, pitch, speed and volume can be set; three takes each time. Everything is done on the device; the voice engine is downloaded once. **My announcements…** gives one of them to a button. |
| 0.25.1 | **Easier to install**: opened from Facebook, Messenger or another app, the start page says how to go to the browser, from where the editor can be installed; when the browser offers no button, it leads to the manual. **Manuals**: the installation is done with the editor, from start to finish; the installation by hand is in an annex. |
| 0.25.0 | **The editor does the installation**: the screen of the buttons is added at the place you choose, with the page indicator and the AUDIO ON / OFF indicator in the top bar; if room is short, an item of the bar goes away with one touch. Before writing, the editor reads the radio: it puts right what would keep EdgeTX Switcher from starting, or says what to change and writes nothing. At the end, it says which screen has the buttons. **New model**, **Rename**, and **add or replace** when exporting. **New project** step by step, in an empty folder. New **Flight controller** part: the settings to enter in Betaflight, INAV, ArduPilot or Rotorflight, with their sheets to print. **Background** of the preview found as the radio does. |
| 0.24.0 | **Projects**: the editor always works on a local copy of the files of the radio, never directly in it. **New project** makes one in three steps, from the radio, a folder or a backup: starting structure, model and settings, project folder. A project always holds the structure, the EdgeTX model and the settings; if one is missing, the editor offers to make it. Start page reduced to **Resume**, the project folder and **New project**. **Complete path** of the project, given once and shown everywhere. **Project** menu: change project or model, new project, update from the radio, history. **Complete backup**: always the whole structure, and it becomes a project again. **iPhone, iPad, Firefox**: projects kept inside the application. **Buttons**: the values and the titles of the groups take all the room there is, and are never cut. **Betaflight**: the choice PID1 to PID3 is called **Rate profile**. |
| 0.23.0 | **New start page**: one question, two answers, **In my radio** or **Already on this device**. **Copy of the radio** guided in three steps: files copied, read again and compared; an existing copy is never replaced. **Resume**, at the very top, reopens everything in one touch, the changes not yet saved included; opening something else first asks what to do with them. **Demo kept apart**: nothing is saved, your files and settings come back as they were when you leave it. **What you are working on**: the model, its folder and “saved” or “not saved” always in sight, on a phone too. |
| 0.22.3 | **Tool settings and documentation**: both open over the whole page. An arrow, exactly where the wrench or the book was, goes back to the previous page; the cross, on the right, leads straight to the page where you started (Buttons or Model). **Groups**: when a group is a choice (a tuning profile), a button is set by the name of the choice (PIDMIN, PIDMID, PIDMAX), not by a value in µs; two buttons exchange their choices, the name can be changed, the exact value is under the advanced settings. On small phones, the values no longer touch. **EdgeTX 2.12.6**: file format checked against the sources (unchanged for the radios already known), RadioMaster GX10 added, new stop of the extended trims in TEST. |
| 0.22.2 | **Lights**: the light of a key is always the one of what the screen draws; a key held for a moment gives its colour back as soon as it is released, whatever moves on the screen. **Settings of the tool** (wrench): they open over the whole page, and their cross comes exactly where the wrench was; closing them comes back to the panel of the gear. **Groups**: under a button, the name of its line in the model (PIDMIN, PIDMID, PIDMAX…) instead of a pulse in µs, in smaller characters; the pulse stays in the slider and in the bubble of help. **Large screens**: the Model page uses the whole width: cards side by side, a larger radio in **Connect**, the whole TEST in one view. |
| 0.22.1 | **Trial address** (`#demo`): the example opens with a real drone model; the values of the buttons, **Connect**, the sticks and the whole Model page can be tried without a radio. Without the settings of a radio, the model is read for the radio chosen in the editor. |
| 0.22.0 | **The gear** opens one panel over the whole page, at once: the log, the languages, the manuals (book) and the settings (wrench); the gear becomes the cross that closes it. The button that closes the file has a picture of its own. **Groups**: what a group drives is written on its bubble and the value of each button under it, changed with a slider, on the Buttons page and in **Connect**. A button added to a group takes its setting with a proposed value; taken out, it is free; put back, it gets its value back, even after the editor was closed; the lines of the model follow, and **Undo** takes it all back at once. **Trial address**: `https://edgetx-switcher.github.io/#demo` opens the example in TEST. |
| 0.21.4 | **Groups**: taking a button out of its group no longer causes the error “GV already used”; its value waits and comes back with it. **Footer**: no tab and no page changes its switch any more, which is the same on the Buttons and Model pages. **TEST** of the Model page: the keys of the Footer menu are at their places, empty cells included. **Every window** has a cross at its top right, always in sight. **Phone**: once confirmed, quitting really closes the editor, without the black message. |
| 0.21.3 | **EDIT / TEST** is in the top bar on every screen, with the look and the place of Write / Read on the Model page (**E** / **T** on a phone). The top bar always stays in sight on the Buttons page too. |
| 0.21.2 | **Small screens**: the settings of the tool stay inside their window; on a phone held upright, EDIT / TEST is the **E** / **T** switch of the top bar, the pages of **Connect** show their number only and **All** replaces “All the links”; the names of the keys are no longer cut. In the 14 languages, the texts stay inside their buttons, large characters included. Fixed: on a phone, touching a control on **Connect** can no longer also press the button that comes to its place. |
| 0.21.1 | **Connect**: a cable dropped on the arrow at the end of a card is linked like one dropped on its name. |
| 0.21.0 | The editor speaks the **14 languages** of the radio and of the manuals; Arabic is written from right to left. **Manuals on line**, in the language of the editor, opened from the top bar, the settings and the help of each setting. **Connect**: the control that mutes the announcements is linked to each setting it silences and tried with it; the words of the needs say what really happens (**Beeper**: beeping or off; **Video power (PIT mode)**: lowest or normal power). In TEST, the names of the status table are no longer played, so an announcement is not heard twice. **Tool settings** folded by theme. **✕** closes the set on the Model page too; closing and leaving always ask. |
| 0.20.0 | **Connect** says exactly what the model does: value, text and announcements of each position, computed by the mixer; role of each position of a control; card **Mute the announcements**. **Lua scripts of the model**, whoever wrote them: read, tried, their announcements placed on the controls, run in **TEST**, copied with their sounds. A channel whose name suits several functions (`OSD`, `LED`) is recognised by its values, or asked about. LED profiles of Betaflight and OSD screens of INAV added to the needs. Groups of buttons of the radio, buttons of EdgeTX 2.10 and 2.11 models, helicopter swashplate and sensors used as switches simulated as on the radio. A special function written by an old version of EdgeTX is no longer shown as switched off. Manuals translated into the 14 languages of the radio. |
| 0.19.2 | **Connect**: a control that switches off instead of on is recognised and marked **OFF**, on the screen, in the test and on the sheets. The 20 radios are drawn again after the manuals of their makers: outlines, shoulder switches, side sliders, flat buttons, wheels, and a back view for the controls placed behind. |
| 0.19.1 | **Connect**: the shoulder switches are drawn where the fingers fall, and the cables go over the row of switches instead of across it. The sheets are saved in one vector PDF. A throttle limit shows the throttle really sent. A radio chosen in the settings appears at once, on the Model page too, and stays chosen the next time; all its switches, pots and trims are drawn and named, even those that the open files do not have. |
| 0.19.0 | **Connect** made anew: the radio drawn with its controls in their places (20 radios), trims and LEDs of the sticks included, one page per page of buttons, a different cable per link, the positions written (`SB↓ + SF↓`), only the cables of what is chosen. Settings made by hand are changed on the spot, without touching the rest. Beeps, announcements, vibration and LEDs by position; pot turned up or down; buttons made on free keys. **Sheets to print**, in colour or in grey. The background of the preview is the one of the radio theme, with nothing to set. |
| 0.18.0 | **Connect a button to a need**: new part of the Model page. A control of the radio is connected with a cable to what it must do (more than 60 needs for drones, planes, gliders, helicopters, cars and boats, with Betaflight, INAV, ArduPilot, Rotorflight or no controller); the editor writes the logical switches, mixes and inputs, gives the line to set in the flight controller and lets you try it at once. Safeties in words, arming checked with the firmware. Settings made by hand are recognised and never changed. The ground check recognises an arming with the switch up. |
| 0.17.2 | Fixed: with the real radio, turning S1 or S2 could stop the test until the editor was restarted. An error no longer stops the test nor the reading of the radio. What the radio tells of each control is written on the Model page and in **Details**. |
| 0.17.1 | **The real radio drives the test**: plugged in by USB in Joystick mode, it moves the sticks, the switches, the arming, the channels and the buttons of the Buttons and Model pages, with nothing to install. The buttons it does not report have a dotted number. On a computer and on Android. |
| 0.16.1 | **Beeps**: a loudspeaker, on the Buttons and Model pages, lights up and sounds at each beep of the radio (mix warnings, Play sound, trims, centres, timers) and says why. **Timers** simulated in TEST. **Model page**: Write / Read button beside the name of the model, the rest at the same positions as on the Buttons page. **Keys** of the RadioMaster GX10 and GX10 MAX and of the Jumper T15-H7, T18-H7 and T22, with a new shape, forks. Fixed: with arrow keys, the ring of the long press and the frame of the groups could not be seen; in TEST, **Audio** also cut the Play track functions of the model. |
| 0.16.0 | **LEDs of the sticks** in TEST, on both pages, with the real Lua scripts of the model. **Sticks drawn**, linked with the sliders both ways, trims at their place around them. **One line per radio** (20 radios), recognised when opening; the keys take the shape and the spacing of its buttons; touch screen known for each radio. **Telemetry**: sensors of the radio link apart, check set back when the sensor changes in kind, altitude and position hold, manual mode and turtle mode of INAV, 5 s delay at the start. Fixed: the help wrongly advised another sensor for the video power and PIT mode. |
| 0.15.1 | Fixed: in TEST, an announcement played both by a special function of the model and by a status cell could be heard twice, depending on the moment of the press. |
| 0.15.0 | **Confirmation by telemetry** (EdgeTX Switcher 0.7.3): green tick or red cross in the status table, failure announcement common or own to each channel, adjustable delay, `FM` sensor added to the model, simulated drone in TEST. **Simplified display**, as an option: the less common settings are folded. Model page: name of the model, file, radio and EdgeTX version at the top left; Write / Read button of fixed width; a theme is chosen without the page moving, the thumbnail chosen is orange. |
| 0.14.0 | **Buttons and Model pages, one radio**: the test is shared (arming, channels, Footer, sound, announcements, pages, trims), a setting changed on one side acts at once on the other, the model is shown as the save will write it, and the number of points to check is the same. **Undo and Redo** on both pages, in the order of the work, even after a save. **Model page**: parts with short names, sorted by theme with a pictogram, the part shown on an orange background, band of pictograms on a phone; Write / Read button with two sides; an open form ends with Confirm or Cancel, and a message explains it. Touch mode set from the Screens part too. Fixed: the threshold of a logical switch beyond the ranges of the radio was accepted; the arrow keys turned the page while a range was being set. |
| 0.13.0 | **Buttons linked to the channels**: the channel and the value of each button, linked one by one or all at once, and the ranges to enter in Betaflight or INAV. **Ground check**: a sheet to tick made from the model, printable, where only the changed lines are to be done again. **Trims**: a trim that no line of the file names is never disabled any more; a second page brings the arrows of the Footer menu. **New settings**: switch positions at start-up, names of the switches and pots, model picture, duplicate for another craft. Pages quicker on a slow device. Fixed: the advice given after a profile for a global variable. |
| 0.12.0 | **Safer writings**: the calibration, internal module and selected model of a radio are never replaced; a file changed meanwhile is not overwritten; an interrupted writing is found and put right at the next opening; the settings the flight depends on are pointed out when they change; an older EdgeTX asks for confirmation; missing files are named. **Model part**: no box at the top of the page any more, one **Read / Write** button and the check button in the top bar, always visible. **Histories** in the Open · Import menu, with the **automatic copies** to put back and the versions of the model to take back. **Live test**: trims (checked with the firmware, 28800 states) and a padlock on every momentary switch. **Screen theme**: choose one, or make one from a photo. Changes of the model not saved are kept if the app closes. Fixed: the failsafe was offered with ELRS / Crossfire, where the radio does not send it; the trims of the model had a wrong number (T1 to T4). |
| 0.11.0 | **Import written at once**: importing (from the radio, another copy, a complete backup or an `.etx`) writes the set into the working place; nothing is left to save. **Radio settings compared one by one**: the same settings written another way (Companion) = nothing to write; settings the editor does not know on the destination = shown in words, with the choice to keep or replace them. **New settings to change**: timers, model settings, trainer, signal alerts, modules (failsafe and its positions, ELRS arming), telemetry sensors (rename, delete), and the radio settings (sound, vibration, start-up announcement, language, screen, alerts, trainer), written with the checksum of `radio.yml` recomputed; 2000 changes checked with the firmware. |
| 0.10.0 | **One working place, one set**: EdgeTX Switcher, buttons file, EdgeTX model, radio settings and files used (model picture, sounds, scripts, widgets) are read, saved, copied and imported together. **Save** writes everything into the working place; **Export a copy to…** writes everything elsewhere; **Import** takes everything from elsewhere without changing the working place. Both menus are the same on the buttons page and in the Model part, which loses its own loading and saving box. New: **Complete backup** (.tar.gz) and its import, import of the `.etx` backups of Companion, check of the editor version before writing (update without losing the work). Fixed: files written by Companion (texts without quotes) were refused; the picture of the model got lost on the radio; “null” and “[object HTMLDivElement]” in the live test, page 2. |
| 0.9.9 | **Widget screen**: at each save, EdgeTX Switcher puts its screen back to 1 x 1 with the top bar only (or App mode in touch mode); a model whose screen showed the flight mode and the sliders gave “1x1 layout required”. Model part: new **Screens** part (settings of each screen, room of the widget, S1 / S2 sliders to turn off); pots named as on the radio (S1 / S2, not P1 / P2), with the trims, in **Switches, pots, trims**; **Live test**: SW1 to SW6 act through the EdgeTX Switcher pages, as the script does (groups, logical switches, global variables, pages, lock), checked against the firmware; **special function editing** (every function of a model, checked against the firmware: 400 changes). Two differences of the computation fixed: output limits from a global variable (up to ±1500 %), Adjust GV with the raw value of a source. |
| 0.9.8 | **Export a copy as…** makes a whole copy: the EdgeTX model and the EdgeTX Switcher settings file go together and replace those of the destination (radio, structure, other copy), from the Model part as from the buttons page; the confirmation says what changes. Model part: editing of the **flight modes** (name, switch, fades, trims) and of the **global variables** (name, unit, precision, range, value per mode), checked with the EdgeTX 2.12.5 firmware. |
| 0.9.7 | Model part, export: a setting exported to the radio, then changed again here, was offered unticked (“also changed on the radio”); it is now ticked. **See the difference** under each box: the setting here and on the destination, and the fields of the file that differ. |
| 0.9.6 | Model part: **Export a copy as…** compares the model with the destination and offers, one tick box each, every logical switch, channel, input, output or curve that differs (a change saved in an earlier session was not carried over: “no change”). The other settings of the destination stay its own. |
| 0.9.5 | Model part: **Export a copy as…** carries over every change made since the model was opened, even already saved, and names them before writing (a copy exported after a saving carried nothing over, while saying the copy was made); a destination that already has these settings is no longer seen as a conflict; nothing to carry over = nothing written, and this is said. Place label “Structure” (no “PC”: the same on a phone or a Mac). |
| 0.9.4 | Model part: editing of the **mixes**, **inputs**, **outputs** and **curves** in plain words, checked with the EdgeTX 2.12.5 firmware; box of the place always shown (structure, other place, lone file), following the file of the buttons, each change announced; **Save**, **Export a copy as…** (radio, structure, another copy, download) and **History** of the model, also from the top bar; when writing, only your changes are applied if the file changed elsewhere, refused if the same things changed; **Model / Buttons** button of the top bar (the “← Buttons” button of the page is removed). Fixed: trim of the mixes shown the wrong way round; live test wrong with a curve whose points are 0. |
| 0.9.3 | Model part: **Edit** mode for the logical switches: change, add, delete in plain words, waiting changes used by every part and the live test, review before / after with the lines of the file, saving to the card with a zip copy of the original and a read-back, or download. Writing checked with the EdgeTX 2.12.5 firmware (1400 changes written back identical). Edge: “-” and “<” shown with their real meaning. |
| 0.9.2 | Model part: **Live test**, the model computed as the radio does (sticks, switches, channels, logical switches, flight mode, global variables), computation compared with the EdgeTX firmware compiled from its sources. |
| 0.9.1 | Model part: trims of each flight mode shown (off, own, from another mode, value); switches SW1 to SW6 named correctly (an extra “SWNaN” item appeared). |
| 0.9.0 | New **Model** part: all the settings of an EdgeTX model in plain words (channels and what drives them, logical switches, inputs, global variables, flight modes, special functions, switches, outputs, whole file), read only, with a check of the EdgeTX 2.10 to 2.12 format for every radio. |
| 0.8.2 | The mode is shown by a badge at the top left of the top bar (red blinking E in EDIT, green T in TEST), for both kinds of bar: the bar stays fully visible. The **Bar** tab is always shown, with the touch-mode switch. When a file opens, its change date is shown. |
| 0.8.1 | Touch mode: “EDIT MODE” also blinks in the virtual top bar. Ctrl+Shift+I is left to the browser. Errors of the page are written to the journal. |
| 0.8.0 | The SIMULATION mode is now called **TEST** (key T, S still works). “EDIT MODE” blinks and never freezes. The orange dot goes when all changes are undone. Computer: one column of pages, with bigger thumbnails, and a wider right column. Phone: Footer and Armed no longer move when the mode changes. |
| 0.7.9 | Computer: tabs **Global**, **Footer**, **Status**, **Bar** at the top of the right column; **Save · Export** button, with an orange dot when there is something to save, and **Export a copy to…**; Quit only asks whether to discard changes; top bar that fits at every window width. Round and square keys stay round and square in large text. |
| 0.7.8 | Phone: **Continue all** at start when Android asks again for the SD card (file and background back in one touch); a finger on the keys SW1 to SW6 scrolls the page; tool settings open at once, even when the card is slow to read; keys and example of shapes no longer overlap, also in large text; Quit button on computers only. |
| 0.7.7 | Phone: names of the switches above them, help summed up behind a **?**, top bar that fits even in large text, **New file** in the Open menu, a pictogram to quit. Keys and bubbles also shown in the general settings and the status table. **Check for an update** in the tool settings. Much faster preview and tool settings. Android: SD card access asked only once, at the first need. |
| 0.7.6 | Pages: duplicate on release or onto “Add a page”, list of pages scrolling by itself while dragging, list no longer going back to page 1. Handles at both ends of groups (edge of the row included), tied to the bubble by a dotted line on a phone. Phone: top bars shown only at the very top of the page. |
| 0.7.5 | Install help on the welcome screen (steps for each device), shown until the editor is installed. |
| 0.7.4 | First published version: EdgeTX Switcher Config, the editor of EdgeTX Switcher. |

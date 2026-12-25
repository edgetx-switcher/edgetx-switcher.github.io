# EdgeTX Switcher

**Several pages of functions for the six lit buttons SW1 to SW6 of your EdgeTX colour radio**, and **EdgeTX Switcher Config**, a visual editor to set them up from a computer, a phone or a tablet.

*[Version française : README.fr.md](README.fr.md)*

![The six buttons of the radio and their page on the screen](widget/docs/img/radio.png)

## The editor: EdgeTX Switcher Config

> 🔒 **Your files and settings never leave your device. Nothing is sent over the Internet.**
>
> The address below is used **only once**, to get the editor, like a download. After that, the editor works with no connection, even in airplane mode. GitHub, which hosts the page, sees that the page was visited; it never sees your files. You can check it yourself: turn off Wi-Fi, then open the editor.

**Editor: [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)** — then “Install” (computer, Android) or “Add to Home Screen” (iPhone, iPad) to keep it on your device.

Prefer never to open an Internet address? Download **`EdgeTX-Switcher-Config-App_v….zip`** from the [download page](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest): everything then happens on your computer.

Step-by-step installation for each device: [editor manual, “Installing the editor”](widget/docs/EN/EDITOR.md#installing-the-editor).

## The radio script: EdgeTX Switcher

1. Download **`EdgeTX-Switcher_v….zip`** from the [download page](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).
2. Copy its `SCRIPTS` and `WIDGETS` folders to the root of the radio SD card.
3. Follow the [user manual, “Installing on the radio”](widget/docs/EN/MANUAL.md#installing-on-the-radio) — or let the editor install the script and complete the model for you.

| | |
| --- | --- |
| 📄 **Up to 15 pages** | Each page gives the six buttons a new role: flight modes, throttle limiter, LEDs, beeps… |
| 💡 **LEDs that speak** | Each button lights up in the colour of its function, page by page. |
| 🔊 **Voice announcements** | The radio announces the setting you choose and the page number. |
| 📊 **Status table** | The bottom of the screen shows the state of important channels in plain words. |
| ⬅️➡️ **Footer menu** | An extra row of buttons, called up by holding a switch; among other things, it turns the pages. |
| 📡 **Confirmation by telemetry** | As an option, a green tick in the status table when the drone confirms the requested state; a red cross and an announcement if it does not. |
| 🔌 **One button, one need** | In the editor, a cable connects a switch to “Arm”, “Flight mode” or “Flaps”; the logical switches and channels are written for you. |
| 🔒 **In-flight lock** | Once armed, the buttons and the touch screen can be locked. |
| 👆 **Touch mode** | As an option, the buttons can also be touched on the screen. |
| 🌍 **14 languages** | Radio messages in English, French, Spanish, German, Italian, Portuguese, Dutch, Polish, Russian, Japanese, Korean, Chinese, Arabic and Indonesian. |

Requires **EdgeTX 2.12 or newer** on a colour radio with function buttons (RadioMaster TX15, TX16S MK3, GX10, Jumper T15, T18H7, HelloRadioSky V12 / V15, FlySky ST16, PA01…) or a 6-position selector (experimental). Tried for real on the RadioMaster TX15 MAX; see [Compatible radios](widget/docs/EN/MANUAL.md#compatible-radios) for the status of each radio. **Always test on the ground, propellers removed, before flying.**

## Manuals

| Language | User manual | Editor manual |
| --- | --- | --- |
| English | [MANUAL.md](widget/docs/EN/MANUAL.md) | [EDITOR.md](widget/docs/EN/EDITOR.md) |
| Français | [MANUAL.md](widget/docs/FR/MANUAL.md) | [EDITOR.md](widget/docs/FR/EDITOR.md) |

Other languages: the radio messages exist in 14 languages, and a quick guide (what it is, privacy, installation on the radio and of the editor on each device, safety) exists in all 14. The complete manuals are in English and French; translations of them are welcome ([documentation index](widget/docs/README.md)).

## Reporting a problem, asking a question

Use the [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) page (free GitHub account needed). **Please write in English or French.** In the editor, ⚙️ > **Report a problem** copies the version numbers and the log for you. Reports are public: leave out anything personal.

Security problem? See [SECURITY.md](SECURITY.md).

## Contributing

Ideas, radio tests and translations are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first: open an issue before any code, and describe every change in English. The maintainer reviews every contribution and may decline it.

Developers: [DEVELOPMENT.md](DEVELOPMENT.md) (repository layout, tests, building).

## No warranty, use at your own risk

EdgeTX Switcher and EdgeTX Switcher Config are free software provided **as is, without any warranty** (see section 15 of the [license](LICENSE)). You use them at your own risk. The flight controls are never handled by EdgeTX Switcher and stay independent of it, but the buttons can drive arming, flight modes, VTX power and more: **after every change, test on the ground, propellers removed, before flying.**

## License

Free software under the [GNU General Public License v3.0 or later](LICENSE). Third-party parts: [THIRD_PARTY.md](THIRD_PARTY.md).

EdgeTX Switcher is an independent project, **not affiliated with nor endorsed by the EdgeTX project**. EdgeTX, RadioMaster, Jumper, FlySky, HelloRadioSky and other names belong to their owners and are used only to say what the software works with.

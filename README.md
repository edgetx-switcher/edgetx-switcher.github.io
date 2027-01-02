# EdgeTX Switcher

**Several pages of functions for the six lit buttons SW1 to SW6 of your EdgeTX colour radio**, and **EdgeTX Switcher Config**, a visual editor to set them up from a computer, a phone or a tablet.

*[Version française : README.fr.md](README.fr.md)*

![The six buttons of the radio and their page on the screen](widget/docs/img/radio.png)

## Install: the editor does everything

1. Open **[https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)** in Chrome or Edge, on a computer or an Android phone, and **install** it: that is the editor, EdgeTX Switcher Config ([step by step, for each device](widget/docs/EN/EDITOR.md#installing-the-editor)).
2. Plug the radio in by USB (**USB Storage** mode), touch **New project** and choose the radio.
3. Prepare your buttons, then **Save**.
4. **Export a copy to…** the radio: the editor installs everything on it and says which screen has your buttons.

There is nothing to copy or to set by hand on the radio. All the details: [user manual, “Installing on the radio”](widget/docs/EN/MANUAL.md#installing-on-the-radio).

> ⚠️ **Opened from Facebook, Messenger or another app?** The editor cannot be installed from there. Touch **⋮**, then **Open in external browser**.

**Try it at once, nothing to install: [the example, in TEST](https://edgetx-switcher.github.io/#demo).**

> 🔒 **Your files and settings never leave your device. Nothing is sent over the Internet.** The **Announcements** page downloads its voice engine once, only if you ask for it; your announcements are not sent.
>
> The address above is used **only once**, to get the editor, like a download. After that, the editor works with no connection, even in airplane mode. GitHub, which hosts the page, sees that the page was visited; it never sees your files. You can check it yourself: turn off Wi-Fi, then open the editor.

Prefer never to open an Internet address? Download **`EdgeTX-Switcher-Config-App_v….zip`** from the [download page](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest): everything then happens on your computer.

## What it does

| | |
| --- | --- |
| 📄 **Up to 15 pages** | Each page gives the six buttons a new role: flight modes, throttle limiter, LEDs, beeps… |
| 💡 **LEDs that speak** | Each button lights up in the colour of its function, page by page. |
| 🔊 **Voice announcements** | The radio announces the setting you choose and the page number. The editor makes new announcements from a text, with the voice of your choice. |
| 📊 **Status table** | The bottom of the screen shows the state of important channels in plain words. |
| ⬅️➡️ **Footer menu** | An extra row of buttons, called up by holding a switch; among other things, it turns the pages. |
| 📡 **Confirmation by telemetry** | As an option, a green tick in the status table when the drone confirms the requested state; a red cross and an announcement if it does not. |
| 🔌 **One button, one need** | In the editor, a cable connects a switch to “Arm”, “Flight mode” or “Flaps”; the logical switches and channels are written for you. |
| 🔒 **In-flight lock** | Once armed, the buttons and the touch screen can be locked. |
| 👆 **Touch mode** | As an option, the buttons can also be touched on the screen. |
| 🌍 **14 languages** | Radio messages, editor and manuals in English, French, Spanish, German, Italian, Portuguese, Dutch, Polish, Russian, Japanese, Korean, Chinese, Arabic and Indonesian. |

Requires **EdgeTX 2.12 or newer** on a colour radio with function buttons (RadioMaster TX15, TX16S MK3, GX10, Jumper T15, T18H7, HelloRadioSky V12 / V15, FlySky ST16, PA01…) or a 6-position selector (experimental). Tried for real on the RadioMaster TX15 MAX; see [Compatible radios](widget/docs/EN/MANUAL.md#compatible-radios) for the status of each radio. **Always test on the ground, propellers removed, before flying.**

## Manuals

| Language | User manual | Editor manual |
| --- | --- | --- |
| English | [MANUAL.md](widget/docs/EN/MANUAL.md) | [EDITOR.md](widget/docs/EN/EDITOR.md) |
| Français | [MANUAL.md](widget/docs/FR/MANUAL.md) | [EDITOR.md](widget/docs/FR/EDITOR.md) |
| Español | [MANUAL.md](widget/docs/ES/MANUAL.md) | [EDITOR.md](widget/docs/ES/EDITOR.md) |
| Deutsch | [MANUAL.md](widget/docs/DE/MANUAL.md) | [EDITOR.md](widget/docs/DE/EDITOR.md) |
| Italiano | [MANUAL.md](widget/docs/IT/MANUAL.md) | [EDITOR.md](widget/docs/IT/EDITOR.md) |
| Português | [MANUAL.md](widget/docs/PT/MANUAL.md) | [EDITOR.md](widget/docs/PT/EDITOR.md) |
| Nederlands | [MANUAL.md](widget/docs/NL/MANUAL.md) | [EDITOR.md](widget/docs/NL/EDITOR.md) |
| Polski | [MANUAL.md](widget/docs/PL/MANUAL.md) | [EDITOR.md](widget/docs/PL/EDITOR.md) |
| Русский | [MANUAL.md](widget/docs/RU/MANUAL.md) | [EDITOR.md](widget/docs/RU/EDITOR.md) |
| 日本語 | [MANUAL.md](widget/docs/JA/MANUAL.md) | [EDITOR.md](widget/docs/JA/EDITOR.md) |
| 한국어 | [MANUAL.md](widget/docs/KO/MANUAL.md) | [EDITOR.md](widget/docs/KO/EDITOR.md) |
| 中文 | [MANUAL.md](widget/docs/ZH/MANUAL.md) | [EDITOR.md](widget/docs/ZH/EDITOR.md) |
| العربية | [MANUAL.md](widget/docs/AR/MANUAL.md) | [EDITOR.md](widget/docs/AR/EDITOR.md) |
| Bahasa Indonesia | [MANUAL.md](widget/docs/ID/MANUAL.md) | [EDITOR.md](widget/docs/ID/EDITOR.md) |

The editor, the manuals, the radio messages and a quick guide exist in the 14 languages of the radio. The manuals can also be read on line: [edgetx-switcher.github.io/docs](https://edgetx-switcher.github.io/docs/). English and French are the reference; the 12 others were translated with AI assistance and have not been checked by native speakers. Corrections are welcome ([documentation index](widget/docs/README.md)).

## Reporting a problem, asking a question

Use the [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) page (free GitHub account needed). **Please write in English or French.** In the editor, ⚙️ > 🔧 > **Report a problem** copies the version numbers and the log for you. Reports are public: leave out anything personal.

Security problem? See [SECURITY.md](SECURITY.md).

## Contributing

Ideas, radio tests and translations are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first: open an issue before any code, and describe every change in English. The maintainer reviews every contribution and may decline it.

Developers: [DEVELOPMENT.md](DEVELOPMENT.md) (repository layout, tests, building).

## No warranty, use at your own risk

EdgeTX Switcher and EdgeTX Switcher Config are free software provided **as is, without any warranty** (see section 15 of the [license](LICENSE)). You use them at your own risk. The flight controls are never handled by EdgeTX Switcher and stay independent of it, but the buttons can drive arming, flight modes, VTX power and more: **after every change, test on the ground, propellers removed, before flying.**

## License

Free software under the [GNU General Public License v3.0 or later](LICENSE). Third-party parts: [THIRD_PARTY.md](THIRD_PARTY.md).

EdgeTX Switcher is an independent project, **not affiliated with nor endorsed by the EdgeTX project**. EdgeTX, RadioMaster, Jumper, FlySky, HelloRadioSky and other names belong to their owners and are used only to say what the software works with.

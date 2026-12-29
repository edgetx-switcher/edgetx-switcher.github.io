# Contributing to EdgeTX Switcher

*[Version française : CONTRIBUTING.fr.md](CONTRIBUTING.fr.md)*

Thank you for your interest! EdgeTX Switcher is a free, non-commercial project run by one maintainer in his spare time. These rules keep it safe for pilots and manageable for him.

## Languages

**Issues, discussions and reviews are in English or French only** (the maintainer reads both). Code, comments in new code, commit messages and pull request descriptions are **in English**.

## Reporting a problem

Open an [issue](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) and choose the form that fits. Give the versions (in the editor: ⚙️ > 🔧 > **Report a problem** > **Copy the information**), the radio and its EdgeTX version, what you did, what you expected and what happened. Reports are public: leave out anything personal.

## Proposing a change

1. **Open an issue first** and describe what you want to change and why. Wait for the maintainer's agreement before writing code: a pull request without a prior agreed issue may be closed.
2. Fork the repository and work on a branch.
3. Open a pull request and fill in **every part of the template, in English**: what the change brings to users, why, how it was tested, and the linked issue.
4. All automatic tests must pass. Add tests for what you change.
5. The maintainer reviews, may ask for changes, and **may decline any contribution**, even a good one, if it does not fit the project. Nothing is merged without his review.

## Rules of the project

- **Flight safety first.** Nothing may change what the radio sends to the model without the pilot knowing. When in doubt, the safest behaviour wins.
- **Privacy.** The editor never sends anything over the Internet: no statistics, no fonts, scripts or services loaded from outside. Test `config/test/ui16.py` enforces it.
- **Never overwrite without asking.** Any write to the SD card or to a model asks for confirmation and keeps a copy of what it replaces.
- **Radio and editor stay identical.** Any change to the file format, the checks, the messages or the layout is made both in the radio script (`widget/sd/…/swlib.lua`, widgets) and in the editor (`config/src/core.js`, `config/src/radio.js`), with tests on both sides.
- **Radio resources.** The script must stay within EdgeTX limits (memory, 20,000 instructions per call); the test bench measures them.
- **Nobody types tagged code.** In the editor, everything is chosen from lists, palettes and dialogs.
- **New messages** are translated into the 14 languages of the radio (generators in `widget/tools/`).
- **Documentation** describes the current version only, for users in general, in simple words. English and French manuals are updated together.
- **Keywords** of the settings file stay in English; button texts are never translated.

## Translations

The manuals of the 12 languages other than English and French and the texts of the editor in these languages were translated with AI assistance: corrections by native speakers are welcome as pull requests, in `widget/docs/<LANG>/` and `config/src/lang/<code>.json` (see [widget/docs/README.md](widget/docs/README.md)). English and French are the reference. Questions are handled in English or French.

## Licence of contributions

By contributing, you agree that your contribution is published under the [GPL-3.0-or-later](LICENSE) licence of the project, and you confirm you have the right to publish it.

## Conduct

Be kind and patient: see [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

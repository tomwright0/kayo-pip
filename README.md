![Illustration of a game playing in a floating window, with the Picture-in-Picture button next to fullscreen](assets/screenshot.png)

# Kayo Sports Picture-in-Picture

Brings back Picture-in-Picture on [Kayo Sports](https://kayosports.com.au), so you can keep the game in a floating window while you do other stuff.

## Install

**[Get it from the Chrome Web Store](https://chromewebstore.google.com/detail/picture-in-picture-for-ka/bmahddedjgfecapiadjaamhieflmnclm)**

Works in Brave, Chrome and Edge, and updates itself. Reload any Kayo tabs you already have open and you're done.

## Or use the userscript

Prefer a userscript manager? Use this instead. You only need one or the other.

### 1. Get Violentmonkey

- [Brave, Chrome or Edge](https://chromewebstore.google.com/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag)
- [Firefox](https://addons.mozilla.org/firefox/addon/violentmonkey/): not tested, and Firefox has its own Picture-in-Picture button that may already do the job

### 2. Allow user scripts (Brave, Chrome and Edge)

**Don't skip this one, the script won't run without it.**

1. Go to your extensions page: `brave://extensions`, `chrome://extensions` or `edge://extensions`
2. Click **Details** on Violentmonkey
3. Turn on **Allow User Scripts**

Can't see that setting? Turn on **Developer mode** on the extensions page instead.

### 3. Install the script

**[Click here to install](https://raw.githubusercontent.com/tomwright0/kayo-pip/main/kayo-pip.user.js)**, then press **Install** on the page Violentmonkey opens.

Reload any Kayo tabs you already have open and you're done. Violentmonkey checks this repo for new versions and updates the script for you.

## Use it

Start playing something, then either:

- click the new Picture-in-Picture button, just left of fullscreen, or
- press `P`

Do the same again to bring the video back.

## Not working?

- **No button?** Reload Kayo. If you're using the userscript, check that Allow User Scripts is on too.
- **Just see a page of code when you install the userscript?** Violentmonkey isn't installed or is turned off.
- **Still broken?** Kayo may have changed their player. [Open an issue](https://github.com/tomwright0/kayo-pip/issues).

## License

[MIT](LICENSE). Not affiliated with Kayo Sports.

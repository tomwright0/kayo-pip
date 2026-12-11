![Illustration of a game playing in a floating window, with the Picture-in-Picture button next to fullscreen](assets/screenshot.png)

# Kayo Sports Picture-in-Picture

Brings back Picture-in-Picture on [Kayo Sports](https://kayosports.com.au), so you can keep the game in a floating window while you do other stuff.

There are two ways to install it. You only need one:

- **[Userscript](#option-1-userscript):** updates itself, needs Violentmonkey
- **[Browser extension](#option-2-browser-extension):** nothing else needed, but you update it by hand

## Option 1: userscript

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

## Option 2: browser extension

For Brave, Chrome or Edge.

1. **[Download the extension](https://github.com/tomwright0/kayo-pip/releases/latest/download/kayo-pip-extension.zip)** and extract the zip somewhere you'll keep it. If you delete the folder, the extension stops working.
2. Go to your extensions page: `brave://extensions`, `chrome://extensions` or `edge://extensions`
3. Turn on **Developer mode**
4. Click **Load unpacked** and pick the extracted folder (the one with `manifest.json` in it)
5. Reload any Kayo tabs you already have open

To update, download the new zip, replace the files in that folder, and press the reload button on the extension.

## Use it

Start playing something, then either:

- click the new Picture-in-Picture button, just left of fullscreen, or
- press `P`

Do the same again to bring the video back.

## Not working?

- **No button?** If you're using the userscript, check that Allow User Scripts is on, then reload Kayo.
- **Just see a page of code when you click install?** Violentmonkey isn't installed or is turned off.
- **Still broken?** Kayo may have changed their player. [Open an issue](https://github.com/tomwright0/kayo-pip/issues).

## License

[MIT](LICENSE). Not affiliated with Kayo Sports.

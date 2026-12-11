# Kayo Sports Picture-in-Picture

A userscript that brings back Picture-in-Picture on [Kayo Sports](https://kayosports.com.au), so you can keep the game in a floating window while you do other stuff.

## Install

### 1. Get Violentmonkey

- [Brave, Chrome or Edge](https://chromewebstore.google.com/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag)
- [Firefox](https://addons.mozilla.org/firefox/addon/violentmonkey/): not tested, and Firefox has its own Picture-in-Picture button that may already do the job

### 2. Allow user scripts (Brave, Chrome and Edge)

1. Go to your extensions page: `brave://extensions`, `chrome://extensions` or `edge://extensions`
2. Click **Details** on Violentmonkey
3. Turn on **Allow User Scripts**

Can't see that setting? Turn on **Developer mode** on the extensions page instead.

### 3. Install the script

**[Click here to install](https://raw.githubusercontent.com/tomwright0/kayo-pip/main/kayo-pip.user.js)**, then press **Install** on the page Violentmonkey opens.

Reload any Kayo tabs you already have open and you're done.

## Use it

Start playing something, then either:

- click the new Picture-in-Picture button, just left of fullscreen, or
- press `P`

Do the same again to bring the video back.

## Updates

Violentmonkey checks this repo for new versions and updates the script for you. To check straight away, open the Violentmonkey dashboard and click the update button on the script.

## Not working?

- **Just see a page of code when you click install?** Violentmonkey isn't installed or is turned off.
- **No button?** Check that Allow User Scripts is on (step 2), then reload Kayo.
- **Still broken?** Kayo may have changed their player. [Open an issue](https://github.com/tomwright0/kayo-pip/issues).

Not affiliated with Kayo Sports.

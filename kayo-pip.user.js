// ==UserScript==
// @name         Kayo Sports - Enable Picture-in-Picture
// @namespace    https://github.com/tomwright0/kayo-pip
// @version      1.0.4
// @description  Removes Kayo's Picture-in-Picture block and adds a PiP button (shortcut: P) to the player.
// @match        https://kayosports.com.au/*
// @match        https://*.kayosports.com.au/*
// @homepageURL  https://github.com/tomwright0/kayo-pip
// @supportURL   https://github.com/tomwright0/kayo-pip/issues
// @downloadURL  https://raw.githubusercontent.com/tomwright0/kayo-pip/main/kayo-pip.user.js
// @updateURL    https://raw.githubusercontent.com/tomwright0/kayo-pip/main/kayo-pip.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  const ATTR = 'disablepictureinpicture';
  const SVG = `<svg viewBox="0 0 100 100" width="25" height="25" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" aria-hidden="true" style="display:block;pointer-events:none">
    <path d="M86 44V22H14v56h30"/><rect x="54" y="54" width="36" height="26" fill="currentColor"/></svg>`;

  function unblock(video) {
    if (video.hasAttribute(ATTR)) video.removeAttribute(ATTR);
  }

  function mainVideo(root) {
    const area = (v) => { const r = v.getBoundingClientRect(); return r.width * r.height; };
    return [...root.querySelectorAll('video')]
      .filter((v) => v.readyState > 0)
      .sort((a, b) => (a.paused - b.paused) || (area(b) - area(a)))[0];
  }

  async function togglePip(root = document) {
    try {
      const video = mainVideo(root) || mainVideo(document);
      const current = document.pictureInPictureElement;
      if (current && (root === document || !video || root.contains(current))) {
        await document.exitPictureInPicture();
      } else if (video) {
        unblock(video);
        await video.requestPictureInPicture();
      }
    } catch (err) {
      console.error('[Kayo PiP]', err);
    }
  }

  function addButtons() {
    for (const fs of document.querySelectorAll('.player-root button[aria-label*="full screen" i], .player-root button[aria-label*="fullscreen" i]')) {
      const bar = fs.parentElement;
      if (bar.querySelector('.kayo-pip-btn')) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `${fs.className} kayo-pip-btn`; // borrow Kayo's button styling
      btn.title = 'Picture in Picture (p)';
      btn.setAttribute('aria-label', btn.title);
      btn.style.cssText = 'width:25px;height:25px;padding:0;margin-left:16px;border:0;background:none;color:#fff;cursor:pointer;flex:none';
      btn.innerHTML = SVG;
      // Keep the player from treating these as clicks on the video.
      for (const type of ['pointerdown', 'mousedown', 'dblclick']) {
        btn.addEventListener(type, (e) => e.stopPropagation());
      }
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePip(btn.closest('.player-root') || document);
        btn.blur(); // so Space keeps controlling playback
      });
      bar.insertBefore(btn, fs);
    }
  }

  // Leaving a game makes Kayo throw its <video> away, which would leave a PiP
  // window frozen on the last frame. Close it instead.
  function closeOrphan() {
    const current = document.pictureInPictureElement;
    if (current && !current.isConnected) document.exitPictureInPicture().catch(() => {});
  }

  let timer = 0;
  function scan() {
    timer = 0;
    document.querySelectorAll('video').forEach(unblock);
    addButtons();
    closeOrphan();
  }

  new MutationObserver(() => {
    if (!timer) timer = setTimeout(scan, 100);
  }).observe(document, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: [ATTR, 'aria-label'],
  });

  window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 'p' || e.repeat || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (!document.querySelector('video')) return;
    e.preventDefault(); // if the extension and userscript are both installed, only one responds
    togglePip();
  }, true);

  scan();
})();

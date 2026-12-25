/* Installing to the home screen */
/* ---------- install to home screen ---------- */
(function () {
  const btn = $('installBtn');
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const onWeb = location.protocol === 'https:' || location.hostname === 'localhost';
  const ua = navigator.userAgent;
  const isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const shareIcon =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Share"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  const plusIcon =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
  let deferred = null;
  if (standalone() || !onWeb) return;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferred = e;
    btn.hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    btn.hidden = true;
    deferred = null;
    toast('Installed. Look for the sunrise and cross on your home screen.');
  });
  // only where installing is really possible: Safari's Add to Home Screen on an iPhone or iPad, or a browser that
  // has offered its own install prompt (beforeinstallprompt, above)
  if (isIOS) btn.hidden = false;
  function guide() {
    const steps = isIOS
      ? [
          `Tap the <strong>Share</strong> button ${shareIcon} in Safari’s toolbar (at the bottom of the screen, or at the top on iPad).`,
          `Scroll down and tap <strong>Add to Home Screen</strong> ${plusIcon}.`,
          `Tap <strong>Add</strong>. The sunrise and cross will appear on your home screen.`,
        ]
      : [
          `Open your browser’s menu (usually <strong>⋮</strong> or <strong>☰</strong>).`,
          `Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.`,
          `Confirm, and the sunrise and cross will appear on your home screen.`,
        ];
    $('installSteps').innerHTML = steps.map(t => `<li><span>${t}</span></li>`).join('');
    show('installOverlay');
  }
  btn.onclick = async () => {
    if (deferred) {
      deferred.prompt();
      const r = await deferred.userChoice.catch(() => null);
      deferred = null;
      if (r && r.outcome === 'accepted') btn.hidden = true;
      return;
    }
    guide();
  };
  $('installDone').onclick = () => hide('installOverlay');
})();

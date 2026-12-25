/* Lock now, clear history, change and forgotten PIN */
$('lockCancel').onclick = () => unlock();
$('lockNowBtn').onclick = () => {
  if (!pinRec && !REQUIRE_PIN) {
    toast('Set a PIN first to lock the page');
    lock('create');
    return;
  }
  lock();
};
$('clearHistBtn').onclick = () => {
  const empty =
    !Object.keys(state.days).length && !Object.keys(state.reflections).length && !Object.keys(state.resolutions).length;
  if (empty) {
    toast('There’s no history to clear');
    return;
  }
  if (pinRec) {
    lock('clear');
    return;
  }
  if (REQUIRE_PIN) {
    lock('create');
    return;
  }
  confirmBox(
    'Clear all history?',
    'This permanently deletes every prayed morning, resolution, reflection and achievement on this phone.',
    'Clear history',
    () => {
      clearAll();
      toast('History cleared');
    }
  );
};
$('changePinBtn').onclick = () => lock(pinRec ? 'change' : 'create');
$('forgotBtn').onclick = () => {
  const f = $('lockFoot');
  f.innerHTML = `<span class="meta" style="flex-basis:100%">A forgotten PIN can’t be recovered. You can erase everything on this page and start fresh, then restore a backup if you have one.</span>
    <button class="link-btn" id="eraseNo">Keep trying</button><button class="link-btn" id="eraseYes" style="color:var(--dawn)">Erase and start over</button>`;
  f.style.flexWrap = 'wrap';
  $('eraseNo').onclick = resetFoot;
  $('eraseYes').onclick = () => {
    try {
      localStorage.removeItem(PIN_KEY);
      localStorage.removeItem(LS_KEY);
      localStorage.removeItem(LS_KEY + '-step');
    } catch (e) {}
    pinRec = null;
    clearAll();
    resetFoot();
    lock('create');
  };
};
function resetFoot() {
  const f = $('lockFoot');
  f.innerHTML = `<button class="link-btn" id="forgotBtn">Forgot PIN?</button>`;
  f.style.flexWrap = '';
  bindForgot();
}
const forgotHandler = $('forgotBtn').onclick;
function bindForgot() {
  $('forgotBtn').onclick = forgotHandler;
  $('forgotBtn').hidden = lockMode !== 'enter';
}

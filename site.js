// Email signup. Without an endpoint (preview) it says so and sends nothing.
document.querySelectorAll('[data-join]').forEach(f => f.addEventListener('submit', async e => {
  e.preventDefault(); const msg = f.querySelector('.join__msg'), url = f.getAttribute('action');
  if (!url) { msg.textContent = "This is a preview. Signup isn't connected yet."; return; }
  msg.classList.remove('join__msg--next', 'join__msg--bad'); msg.textContent = 'Adding you...';
  try {
    const r = await fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams(new FormData(f)) }), d = await r.json();
    if (d.status === 'quarantined' && d.url) { location.href = d.url; return; } // Kit wants to check this is a person
    if (!r.ok || d.status !== 'success') throw 0;
    f.reset(); msg.innerHTML = "<strong>One more step</strong> Open the email I just sent you and click the button. You're not on the list until you do.";
    msg.classList.add('join__msg--next'); msg.scrollIntoView({ block: 'nearest' });
  }
  catch { msg.classList.add('join__msg--bad'); msg.textContent = "That didn't go through. Check your email address and try again."; }
}));

// Funnel: point at a step, tab to it or tap it to open its panel. A phone shows the open panel under the funnel.
const steps = [...document.querySelectorAll('.life__chart ol>li')], wide = matchMedia('(min-width:801px)');
steps.forEach(li => {
  const stage = li.querySelector('.stage'), on = () => steps.forEach(x => x.classList.toggle('on', x === li));
  let opened = false; // this tap only opened the panel, so it shouldn't follow the link too
  stage.addEventListener('pointerdown', e => { opened = e.pointerType === 'touch' && wide.matches && !li.classList.contains('on'); if (opened) on(); });
  stage.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') on(); });
  stage.addEventListener('focusin', on);
  stage.addEventListener('click', e => { if (!wide.matches) { e.preventDefault(); on(); return; } if (opened) e.preventDefault(); opened = false; });
});

// Work with me and Experience: a phone shows these as a list you tap open. Wider screens keep every answer open.
const asks = [...document.querySelectorAll('.problems details,.how')], fitAsks = () => asks.forEach(d => { d.open = wide.matches; const s = d.firstElementChild; wide.matches ? s.setAttribute('tabindex', '-1') : s.removeAttribute('tabindex'); });
fitAsks(); wide.addEventListener('change', fitAsks);

// Phones: the header menu opens and closes.
const menuBtn = document.querySelector('.head__menu'), head = document.querySelector('.head');
if (menuBtn) {
  const setMenu = open => { head.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', open); };
  head.classList.add('has-menu');
  menuBtn.addEventListener('click', () => setMenu(!head.classList.contains('is-open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && head.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); } });
}

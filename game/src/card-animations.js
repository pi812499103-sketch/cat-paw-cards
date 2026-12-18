// Juice: shake, floating damage numbers, victory confetti.
function shake(id) {
  const el = document.getElementById(id);
  el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit');
}
function damageNumber(id, text) {
  const r = document.getElementById(id).getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'dmg'; el.textContent = text;
  el.style.left = (r.left + r.width / 2 - 30) + 'px';
  el.style.top = (r.top + 10) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}
function confetti() {
  const bits = ['🐟', '🎉', '⭐', '🐾', '🎊'];
  for (let i = 0; i < 36; i++) {
    const el = document.createElement('div');
    el.className = 'confetti';
    el.textContent = bits[i % bits.length];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDelay = (Math.random() * .8) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }
}

// Core duel state and rules. English is the default language; 中文 toggles.
let lang = 'en';
const L = (zh, en) => lang === 'zh' ? zh : en;
let s;

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function newGame() {
  s = { php:50, chp:95, shield:0, energy:3, fish:0, turn:1, over:false, won:false,
        combo:0, bestCombo:0, poison:0, damageDealt:0,
        deck: shuffle([...DECK_RECIPE]), discard:[], hand:[], oppHand:5, intent:null };
  s.intent = pickIntent(s);
  draw(5);
  document.getElementById('catFace').textContent = '🐱';
  document.getElementById('endScreen').classList.add('hidden');
  log(L('开局！先看看猫店长想干嘛 👀', 'Game start! Read the cat’s intent first 👀'));
  render();
}

function draw(n) {
  while (n-- > 0) {
    if (!s.deck.length) { s.deck = shuffle(s.discard.length ? s.discard : [...DECK_RECIPE]); s.discard = []; }
    if (s.hand.length < 8) s.hand.push(s.deck.pop());
  }
}

function log(m) { document.getElementById('log').textContent = m; }

function hurtCat(dmg, fish) {
  // Combo: every attack after the first in a turn adds +2 damage.
  const bonus = s.combo > 0 ? 2 * s.combo : 0;
  const total = dmg + bonus;
  s.combo++; s.bestCombo = Math.max(s.bestCombo, s.combo);
  s.chp -= total; s.damageDealt += total;
  s.fish = Math.min(5, s.fish + fish);
  beep(520); shake('catBox'); damageNumber('catBox', '-' + total);
  log(L(`命中！店长 -${total} 血${bonus ? `（连击 +${bonus}）` : ''}${fish ? `，+${fish}🐟` : ''}`,
        `Hit! Cat -${total} HP${bonus ? ` (combo +${bonus})` : ''}${fish ? `, +${fish}🐟` : ''}`));
  checkEnd();
}

function play(i) {
  const card = cardById(s.hand[i]);
  if (!card || s.over || s.energy < card.c || (card.need && s.fish < card.need)) return;
  s.energy -= card.c;
  s.discard.push(s.hand.splice(i, 1)[0]);
  if (card.kind !== 'attack') s.combo = 0;
  switch (card.id) {
    case 'quick-paw': hurtCat(6, 1); break;
    case 'feather': hurtCat(11, 1); break;
    case 'laser': s.poison += 3; hurtCat(10, 2); break;
    case 'bowl-of-fish': s.fish -= 3; hurtCat(22, 0); break;
    case 'shield': s.shield += 9; beep(340);
      log(L('你钻进纸箱，护盾 +9 📦', 'You hide in a box: +9 shield 📦')); break;
    case 'catnip': s.php = Math.min(50, s.php + 7); draw(1); beep(660);
      log(L('喝口茶，生命 +7 🍵', 'A sip of tea: +7 HP 🍵')); break;
  }
  if (!s.over && s.fish >= 3 && !s.hand.includes('bowl-of-fish')) s.hand.push('bowl-of-fish');
  render();
}

function endTurn() {
  if (s.over) return;
  if (s.poison > 0) {
    s.chp -= s.poison; s.damageDealt += s.poison;
    log(L(`猫薄荷中毒，店长 -${s.poison} 血 ☠️`, `Catnip poison ticks: cat -${s.poison} HP ☠️`));
    s.poison = Math.max(0, s.poison - 1);
    if (checkEnd()) { render(); return; }
  }
  const it = s.intent;
  if (it.t === 'attack' || it.t === 'charge') {
    const absorbed = Math.min(s.shield, it.v);
    s.shield -= absorbed; s.php -= (it.v - absorbed);
    beep(180); shake('playerBox'); damageNumber('playerBox', '-' + (it.v - absorbed));
    log(L(`店长一爪拍来 ${it.v} 点${absorbed ? `，护盾挡下 ${absorbed}` : ''}！`,
          `The cat swats for ${it.v}${absorbed ? `, shield blocks ${absorbed}` : ''}!`));
  } else if (it.t === 'heal') {
    s.chp = Math.min(95, s.chp + it.v);
    log(L('店长偷吃布丁，恢复 8 血 🍮', 'The cat sneaks pudding and heals 8 HP 🍮'));
  } else {
    s.fish = Math.max(0, s.fish - 1);
    log(L('店长叼走 1 条小鱼干 🐟', 'The cat steals 1 fish 🐟'));
  }
  if (checkEnd()) { render(); return; }
  s.turn++; s.energy = 3; s.shield = 0; s.combo = 0;
  s.oppHand = 4 + Math.floor(Math.random() * 3);
  s.intent = pickIntent(s);
  draw(2); render();
}

function checkEnd() {
  if (s.chp <= 0) { s.over = true; s.won = true; }
  else if (s.php <= 0) { s.over = true; s.won = false; }
  if (s.over) showEndScreen();
  return s.over;
}

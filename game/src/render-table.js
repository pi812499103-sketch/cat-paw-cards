// Rendering the felt table, screens, and input wiring.
const $ = id => document.getElementById(id);

function render() {
  $('catName').textContent = L('奶油猫店长', 'Cream Cat Keeper');
  $('youName').textContent = L('你', 'You');
  $('endBtn').textContent = L('结束回合 ▶', 'End Turn ▶');
  $('langBtn').textContent = lang === 'zh' ? '🌐 English' : '🌐 中文';
  $('soundBtn').textContent = soundOn ? L('🔊 声音开', '🔊 Sound on') : L('🔇 静音', '🔇 Muted');
  $('rules').innerHTML = L(
    '<b>怎么玩：</b>每回合 3 点精力，点手牌出牌。连续攻击叠<b>连击</b>（每次 +2 伤害），攻击攒小鱼干 🐟，攒够 3 条放终极牌。先看猫的<b>意图</b>再决定进攻还是叠护盾。',
    '<b>How to play:</b> 3 energy per turn — click cards to play. Chain attacks for a <b>combo</b> (+2 damage each), earn dried fish 🐟, spend 3 on the ultimate. Read the cat’s <b>intent</b> before choosing attack or shield.');

  $('oppHand').innerHTML = Array.from({ length: s.oppHand }, () => '<div class="card-back">🐾</div>').join('');
  $('php').textContent = `❤️ ${Math.max(0, s.php)} / 50`;
  $('phpBar').style.width = Math.max(0, s.php / 50 * 100) + '%';
  $('chp').textContent = `❤️ ${Math.max(0, s.chp)} / 95`;
  $('chpBar').style.width = Math.max(0, s.chp / 95 * 100) + '%';
  $('playerBadges').innerHTML =
    `<span class="badge">⚡ ${L('精力', 'Energy')} ${s.energy}/3</span>` +
    `<span class="badge shield">🛡️ ${L('护盾', 'Shield')} ${s.shield}</span>` +
    `<span class="badge fish">🐟 ${s.fish}/3</span>`;
  $('catBadges').innerHTML =
    `<span class="badge">${L('第', 'Turn')} ${s.turn}${L(' 回合', '')}</span>` +
    (s.poison > 0 ? `<span class="badge poison">☠️ ${L('中毒', 'Poison')} ${s.poison}</span>` : '') +
    `<span class="badge">🃏 ${L('手牌', 'Hand')} ${s.oppHand}</span>`;
  $('combo').textContent = s.combo >= 2 ? `🔥 COMBO ×${s.combo} 🔥` : '';
  $('deckCount').textContent = `${L('牌堆', 'Deck')} ${s.deck.length}`;
  $('discardCount').textContent = `${L('弃牌', 'Discard')} ${s.discard.length}`;
  $('intent').innerHTML = `${L('猫的意图', 'Cat’s intent')}<br>${lang === 'zh' ? s.intent.txt : s.intent.txte}` +
    (s.intent.t === 'attack' || s.intent.t === 'charge'
      ? `<br>${L('预计伤害', 'Incoming damage')} ${s.intent.v}` : '');

  $('hand').innerHTML = s.hand.map((id, i) => {
    const c = cardById(id);
    const disabled = s.over || s.energy < c.c || (c.need && s.fish < c.need);
    return `<button class="card ${c.rarity}" ${disabled ? 'disabled' : ''} onclick="play(${i})">
      <span class="cost">${c.c}⚡</span><span class="rarity">${c.rarity}</span>
      <div class="icon">${c.i}</div><h3>${lang === 'zh' ? c.n : c.ne}</h3>
      <p>${lang === 'zh' ? c.d : c.de}</p></button>`;
  }).join('');
  $('endBtn').style.display = s.over ? 'none' : '';
}

function showEndScreen() {
  $('catFace').textContent = s.won ? '😻' : '😼';
  $('endFace').textContent = s.won ? '😻🏆' : '😿';
  $('endTitle').textContent = s.won ? L('胜利！', 'VICTORY!') : L('败北…', 'DEFEAT…');
  $('endText').textContent = s.won
    ? L('小鱼干归你啦，店长认你当老大！', 'The dried fish are yours — the keeper accepts you as boss!')
    : L('你被拍趴了……店长守住了小鱼干，再来一局报仇！', 'Swatted flat… the keeper keeps the fish. Rematch?');
  $('endStats').innerHTML =
    `<div class="score">⏱️ ${L('回合', 'Turns')} ${s.turn}</div>` +
    `<div class="score">💥 ${L('总伤害', 'Damage')} ${s.damageDealt}</div>` +
    `<div class="score">🔥 ${L('最高连击', 'Best combo')} ×${s.bestCombo}</div>` +
    `<div class="score">🐟 ${L('小鱼干', 'Fish')} ${s.fish}</div>`;
  $('againBtn').textContent = L('🔁 再来一局', '🔁 Play Again');
  $('endScreen').classList.remove('hidden');
  if (s.won) confetti();
}

$('startBtn').onclick = () => { $('titleScreen').classList.add('hidden'); newGame(); };
$('againBtn').onclick = () => newGame();
$('endBtn').onclick = endTurn;
$('langBtn').onclick = () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  render();
};
$('soundBtn').onclick = () => { soundOn = !soundOn; render(); };
document.addEventListener('keydown', event => {
  const key = event.key.toLowerCase();
  if (key === 'e' && !s.over) endTurn();
  else if (key === 'r' && s.over) newGame();
  else if (key === 'l') $('langBtn').click();
  else if (key >= '1' && key <= '8') { const i = Number(key) - 1; if (i < s.hand.length) play(i); }
});

// Demo states for screenshots / sharing: #battle, #victory, #defeat.
function demoState(kind) {
  $('titleScreen').classList.add('hidden');
  newGame();
  if (kind === 'battle') {
    s.turn = 4; s.php = 38; s.chp = 57; s.shield = 9; s.fish = 3; s.energy = 2;
    s.combo = 2; s.bestCombo = 2; s.poison = 2; s.damageDealt = 38;
    s.hand = ['quick-paw', 'feather', 'shield', 'laser', 'bowl-of-fish'];
    s.discard = ['quick-paw', 'catnip', 'shield'];
    s.intent = { t:'charge', v:20, txt:'😼 蓄力重拍', txte:'😼 Charging a heavy swat' };
    log('Hit! Cat -13 HP (combo +2), +1🐟 — ultimate ready!');
    render();
  } else if (kind === 'victory') {
    s.turn = 6; s.chp = 0; s.php = 31; s.fish = 2; s.damageDealt = 103; s.bestCombo = 4;
    s.over = true; s.won = true; render(); showEndScreen();
  } else if (kind === 'defeat') {
    s.turn = 8; s.php = 0; s.chp = 34; s.damageDealt = 61; s.bestCombo = 3;
    s.over = true; s.won = false; render(); showEndScreen();
  }
}
const demo = location.hash.replace('#', '');
if (['battle', 'victory', 'defeat'].includes(demo)) demoState(demo);
else { newGame(); $('titleScreen').classList.remove('hidden'); }

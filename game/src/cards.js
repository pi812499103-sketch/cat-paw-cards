// Card definitions: rarity drives border colour, kind drives combo rules.
const CARDS = [
  { id:'quick-paw',   rarity:'common',    kind:'attack', n:'猫爪快拍',   ne:'Quick Paw',      i:'🐾', c:1, d:'造成 6 点伤害，+1🐟',        de:'Deal 6 damage, +1🐟' },
  { id:'feather',     rarity:'rare',      kind:'attack', n:'逗猫棒连击', ne:'Feather Combo',  i:'🪶', c:2, d:'造成 11 点伤害，+1🐟',       de:'Deal 11 damage, +1🐟' },
  { id:'shield',      rarity:'common',    kind:'guard',  n:'纸箱护盾',   ne:'Cardboard Shield',i:'📦', c:1, d:'获得 9 点护盾',              de:'Gain 9 shield' },
  { id:'catnip',      rarity:'rare',      kind:'heal',   n:'猫薄荷茶',   ne:'Catnip Tea',     i:'🍵', c:1, d:'恢复 7 点生命，抽 1 张牌',    de:'Heal 7 HP, draw 1 card' },
  { id:'laser',       rarity:'epic',      kind:'attack', n:'激光笔乱舞', ne:'Laser Dance',    i:'🔴', c:2, d:'造成 5×2 点伤害，+2🐟，猫中毒', de:'Deal 5×2 damage, +2🐟, poison the cat' },
  { id:'bowl-of-fish',rarity:'legendary', kind:'attack', n:'满盆小鱼干', ne:'Bowl of Fish',   i:'🐟', c:0, need:3,
    d:'消耗 3🐟，造成 22 点伤害', de:'Spend 3🐟, deal 22 damage' },
];
const DECK_RECIPE = ['quick-paw','quick-paw','quick-paw','feather','feather','shield','shield',
  'catnip','catnip','laser','laser','quick-paw','shield','feather'];
const cardById = id => CARDS.find(c => c.id === id);

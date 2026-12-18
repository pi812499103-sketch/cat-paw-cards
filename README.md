# cat-paw-cards

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/pi812499103-sketch/cat-paw-cards/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/pi812499103-sketch/cat-paw-cards/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# 猫爪牌局 Cat Paw Cards

An original card battler with a title screen, combo chains, poison, rarity tiers, an ultimate card, and victory/defeat score screens. A cream-cat shopkeeper guards the last pack of dried fish — duel it with cards and take the fish home. Fully offline, no dependencies, 中文 / English toggle in the top-right corner.

原创卡牌对战游戏：奶油猫店长守着最后一包小鱼干。先看猫的意图再决定进攻或护盾，攻击攒小鱼干放终极牌「满盆小鱼干」，约 3 分钟一局，含胜负结算与重开。

## How to play
- You have **3 energy** per turn; click cards in your hand to play them.
- Read the **cat's intent** in the middle (swat / charging heavy swat / sneaking pudding to heal / stealing your fish) and decide whether to attack or shield.
- Attacks earn dried fish. Collect **3 fish** to unleash the ultimate card **Bowl of Fish** (22 damage).
- Chain attacks for a **combo** (+2 damage per link); Laser Dance poisons the cat.
- Reduce the keeper's HP (95) to 0 to win; if you fall first, you lose. Score screen shows turns, damage and best combo.

| Card | Cost | Effect |
|---|---|---|
| Quick Paw | 1 | 6 damage, +1 fish |
| Feather Combo | 2 | 11 damage, +1 fish |
| Cardboard Shield | 1 | +9 shield |
| Catnip Tea | 1 | Heal 7 HP, draw 1 |
| Laser Dance | 2 | 5x2 damage, +2 fish, poison |
| Bowl of Fish | 0 | Spend 3 fish, 22 damage |

## Structure
- `game/index.html` + `game/styles.css` — felt-table layout, title and end screens
- `game/src/cards.js` — card definitions and rarities
- `game/src/game-state.js` — duel rules, combo and poison
- `game/src/opponent-ai.js` — the keeper's telegraphed intent
- `game/src/render-table.js` — rendering and input (demo states: `#battle`, `#victory`, `#defeat`)
- `game/src/card-animations.js`, `game/src/sound.js` — juice and bleeps

## Run it

```sh
# play: open game/index.html in any desktop browser (offline)
# hand in: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>

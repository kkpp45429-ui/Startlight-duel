# Starlight Duel （星辉牌局）

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/kkpp45429-ui/Startlight-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/kkpp45429-ui/Startlight-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

An original single-file card battler for the make.fun "Make the best card game" bounty.
You are a starlight mage dueling the AI shadow player **Night Owl**. First hero to
drop the opponent from 30 HP to 0 wins.

## How to play

- Open `game/index.html` in a desktop browser. Fully offline, no network requests,
  no external assets (all CSS/JS inline).
- Each turn you gain +1 max energy (cap 10) and refill; draw 1 card.
- Click a hand card to summon it if you can pay its 💎 cost (board max 5).
- Click one of your ready minions, then click an enemy minion or the enemy hero
  portrait to attack. Minions trade damage both ways.
- Cards have cost / ⚔ attack / ❤ health, rarity tiers （普通→传说）, and effects:
  🛡 shield (blocks one hit), ❄ freeze (skip a turn), 💚 heal 4, 🂠 draw cards,
  and charge (attack the turn it is played).
- The AI plays its strongest affordable cards, trades into killable/threatening
  minions, freezes and heals, and goes face when ahead.
- Keyboard: Space = end turn, 1–7 = play hand card, Esc = cancel selection.

## Files

- `game/index.html` — the complete game (title / battle / win / lose screens).
  `?screen=title|battle|win|lose` deep-links each state for screenshots.
- `main.ts` — Node 22+ entry; `node main.ts` copies `game/` to `out/`.
- `screenshots/` — battle.jpg, title.jpg, win.jpg, lose.jpg (1280×800 renders).

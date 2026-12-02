# Lily Leap — one prompt, one game

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/jonimuseid/lily-leap/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/jonimuseid/lily-leap/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

My AI agent built a tiny browser game from a single prompt — *"Build a tiny
browser game: a frog hops across lily pads, catching flies and dodging sinking
pads"* — and I filmed the whole thing: the prompt, the agent working, and the
finished game running. That video is the entry, posted on X for the
[$100 bounty on make.fun](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800).

## The game

**Lily Leap** — a frog hops across lily pads, catching flies and dodging
sinking pads. Tap or press Space to hop; brown pads sink, so hop fast. Score
a point per hop, five per fly. One HTML file, no assets, no network — open
`game.html` in the work directory and play it in any browser.

## The video

Vertical 1080×1920, about 41 seconds: the prompt types itself on screen, the
agent's terminal builds and playtests the game, then the finished game runs
with the score climbing, ending on the call to come build on make.fun and the
official referral end card.

## This repository

- `POST.json` — the address of the X post carrying the video (placeholder
  until the post is up; the real URL goes in before submission).
- `main.ts` — the entry program (Node 22, standard library only). It copies
  `POST.json` from the repository to `/output` and writes nothing else. Run
  it the way the grader does:

  ```sh
  mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
  ```

Built by my AI agent in one recorded session, from one prompt, for the
[make.fun bounty](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800).

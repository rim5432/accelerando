# The page — background, and the traces that met a reader

What the film's page on Bilibili showed on 2026-11-26. It is background to the three readers of
[`context.md`](context.md), not the basis of them: most of what viewers left was not about the film,
and the dossiers were built to be tested against the scenes, not sampled from a feed.

*Measured* by [`../../09_scripts/reception.py`](../../09_scripts/reception.py), with the
environment set first (the network is reached through a proxy), from the repository root:

```bash
. ./tools/env.sh
python -I reference/09_scripts/reception.py reference/11_aesthetics/audience
```

It writes [`page.csv`](page.csv) (a row per run), [`page.json`](page.json),
[`danmaku.csv`](danmaku.csv) and [`comments.csv`](comments.csv). Run it again and the counts move.

## What was read, and what was not

| | Read | Not read |
|---|---|---|
| Danmaku | all 12, at the second each was sent | — |
| Comments | 19 of 108: the three most-approved threads, with their replies, and the three newest comments | 89, which need a login |
| The most-approved comment the interface returned | its text and its seven replies | its picture: the address returns "no such key" |
| Counters | one instant | any time before or after |

- **The clock.** A danmaku's time is the player's position when it was sent — seconds of the
  upload, which begin with the capture's first frame. `D12`, at 63.3 s, falls on the flash's first
  frame.
- **No account is named.** A reply's "@name :" prefix is cut. A danmaku is `D1` to `D12` in time
  order; a thread is `H1` to `H3` (most-approved) or `N1` to `N3` (newest).

## The page, at one instant

| Counter | Value | Share of views |
|---|---|---|
| Views | 19,850 | — |
| Likes | 1,335 | 6.7 % |
| Favorites | 574 | 2.9 % |
| Shares | 191 | 1.0 % |
| Comments | 108 | 0.5 % |
| Coins | 81 | 0.4 % |
| Danmaku | 12 | 0.06 % |

Three things stand in its shape: favorites are high against coins (seven to one), which is what a
page kept for how it was made looks like; comments are nine times the danmaku; and nothing after
63.3 s was shouted at.

## The traces that met a reader

Each of these matches one dossier of [`context.md`](context.md) closely enough to note. None of
them built one. Dates are 2026, at +08:00.

| Reader | Left | Likes | Original | Rendering |
|---|---|---|---|---|
| The insider | `D1`, a danmaku at 8.1 s | — | 怎么感知机就一下跳到深蓝了，这不对吧 | How does it jump from the Perceptron straight to Deep Blue? That's not right |
| The insider | `N1`, a comment, 10-22 | 0 | 中间的Ai理论铺垫时期缺了，1980-2000。 | The period of AI theory in the middle is missing: 1980–2000 |
| The insider | `D6`, a danmaku at 35.3 s | — | 这里的推理模型竟然是25年1月，也就是r1发布的时间，而不是o1的24年9月 | The reasoning model here is dated January 2025: R1's release, not o1's September 2024 |
| The insider | `D7`, a danmaku at 36.7 s, as *Wait.* appears | — | DeepSeek最好用这一个，先给结论，然后推理一番，完之后发现自己错了又改口 | DeepSeek fits this one best: a conclusion first, then reasoning, then it finds it was wrong and takes it back |
| The anxious reader | `H3.1`, a comment, 09-30 | 53 | 2024年我刚接触ai，当时的感觉是，这是一个有新意的小玩意，但是没啥用。然而就在前天，codex更新，出现了沙盒限制的问题，我第一反应是完了，我的活要来不及干了 | In 2024 I had just met AI. It felt like a novel little toy, but not much use. Yet the day before yesterday Codex updated and a sandbox limit appeared, and my first thought was: it's over, my work won't get done in time |
| The passer-by | `D11`, a danmaku at 62.3 s | — | 吓哭了 | Scared to tears |
| The passer-by | `D12`, a danmaku at 63.3 s | — | 太帅了 | So cool |
| All three | `D4`, a danmaku at 16.0 s | — | ！？一天内完成？！ | ?! Finished in a day?! |

## Two facts about the film, from the same page

- **The bed.** `D2`, a danmaku at 8.9 s: "f1电影的主题曲诶" ("hey, that's the theme from the F1
  movie"). The page carries a tag, 发现《F1》, that the uploader's own tags do not. The provenance of
  the bed is a question for [`../../04_audio/`](../../04_audio/README.md).
- **The place.** Published in Story mode, 1080 × 1920, among forty neighbours of the same kind
  ([`page.json`](page.json); [`../author/context.md`](../author/context.md)).

## Not used

The other danmaku and the reply threads — jokes about the meme, not the film — are in
[`danmaku.csv`](danmaku.csv) and [`comments.csv`](comments.csv). They changed no dossier.

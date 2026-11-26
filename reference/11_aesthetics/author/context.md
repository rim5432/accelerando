# The author's dossier — the situation the film was made in

Read this before [`scenes.md`](scenes.md) and [`arrangement.md`](arrangement.md). It is ordered from
what the author said to what is *inferred* from it. What is not known is listed last, each with what
would settle it.

## The period

| Date | What happened | Source |
|---|---|---|
| 2026-09-27 | the film's last date (the odometer stops at 2026.09.27, 79.7–82.8 s); the date of a linux.do topic, "A one-take history of AI made with Opus 5.5", found by search and never opened | *found by search*, not opened; [`../../08_notes/tech-stack.md`](../../08_notes/tech-stack.md) §7 |
| 2026-09-29 12:35:01 | publication, by X-vision | *measured*, [`../audience/page.json`](../audience/page.json) |
| 2026-09-29 21:46 | the earliest comment read, nine hours later | *measured*, `comments.csv` |
| 2026-10-22 | the newest comment the interface returns: nothing newer in the five weeks to 2026-11-26 | *measured* |

So the film's clock runs out on the day of its own making, two days before it was published. Its
last six scenes — 2026.02 to 2026.09.27 — are the author's own last two quarters, not a forecast.

## Said by the author (*quoted*)

- **The title**, the only account of the work:
  > AI的76年，91秒一镜到底。 画面由Opus5.5编写的代码实时渲染。迭代完善了几轮，一天内完成的视频制作
  >
  > AI's 76 years, 91 seconds, one take. The frames are rendered in real time by code written by
  > Opus 5.5. Refined over a few rounds; the video was finished in a day.
- **The description**: `-`. Nothing was written under the film.
- **The tags**: 视频制作, 一镜到底, 画面 — *video making*, *one take*, *the image*.
- **In the film**, where a title would be (79.1–82.4):
  > 画面由 Claude Opus 5.5 编写的代码实时渲染 · by YZ
  >
  > Frames rendered in real time by code written by Claude Opus 5.5 · by YZ

## Shown by the page (*measured*, 2026-11-26)

- **The upload** is 1080 × 1920, 92 s on its page, published in Story mode: the vertical feed a
  thumb scrolls. The page's name for its one part is `yuanhe-media (10)`.
- **The account**, X-vision, is a collector of resources — its card reads "up会一直整理各种资源"
  ("the uploader will keep putting resources together"), 1,838 followers — and it carries a sibling
  of this film: "AI模型编年史，感受夸张的时代变化！视频由OPUS5.5耗时一天完成" (*A chronicle of AI
  models: feel the change of the times! The video took Opus 5.5 a day*), 174 s.
- **The neighbours.** The page offers forty videos beside it; most are titled by a model or its
  maker, in the same two-part form — a model's name, then a reaction. Their titles are the period's
  voice:
  > opus 5.5花了10h做出来的PV，震撼瘫坐！
  > 用ClaudeOpus 5.5一句话生成的动画，已瘫坐在椅子上
  > 吓哭了Opus5.5 AGI概念MV
  > Opus5.5的鹈鹕测试已进入下一个纪元...奥特曼瘫坐在地仿佛看到原子弹爆炸
  > Opus 5.5 把 “瘫坐长椅，看到原子弹爆炸”做成了动画！
  > 本视频完全由GPT-6 Astra制作而成

  Two things follow. "Slumped on a bench, as if seeing the atomic bomb explode", "scared to tears",
  "slumped in shock" are this feed's stock words for being overwhelmed. And the model names on the
  film's own beam — GPT-6 Astra among them (66–80 s) — are the names its neighbours compete by.

## Inferred, each with what would confirm it

| Reading | What it rests on | What would settle it |
|---|---|---|
| **The maker is not the uploader.** "by YZ" against X-vision, a collector; the linux.do topic two days earlier is probably the maker's own share | the credit; the card; the topic's date | the author's post |
| **A person directing a model, in one day.** The work is the ask, the selection and the rounds of correction; the frames are not drawn by hand | the title; the credit; the look of every device | the prompt and its rounds |
| **The copy may be the model's.** Who wrote the fourteen subtitles is not on screen | none but the title's wording | the source |
| **Made for the feed.** Vertical, 91 s, a bright first frame, a loop, a title that states facts — dry, among shouted neighbours | the page's Story mode; the film's first and last frames; the neighbours' titles | the author's account of where it was made for |
| **Shared as a resource.** A curator's plain title is a label on a find, not a hook | the card; the tags; the title's form | — |
| **The tenth export.** `yuanhe-media (10)` is how a browser numbers a repeated download | the part's name | — |

## What the situation shows in the film

- **One grammar, fourteen times.** Every node changes in the same frame — the odometer starts, the
  old copy clears, the title decodes, the device arrives on a pulse
  ([`../06_script/script.md`](../../06_script/script.md), *The node change*). It is a strong
  choice and a cheap one: a rule is written once, and a day's work is spent on the devices.
- **A camera that holds.** 1,660 of 2,738 frame pairs fit one move
  ([`../../08_notes/camera.md`](../../08_notes/camera.md)). The same holds for it.
- **Everything procedural.** Boards, stones, domes, terrain and particles are generated, not
  modelled ([`../../08_notes/tech-stack.md`](../../08_notes/tech-stack.md)).
- **A bed that is not the author's.** The page tags the music 发现《F1》 — most plausibly the 2025
  racing film (*inferred*) — and a viewer names it at 8.9 s: the film's speed is borrowed.

Whether each of these is a discovery or a cost is not settled here; the alternative to all four is
that the author chose stillness and repetition for a small vertical screen. The author's iteration
log would tell.

## Not known

- Who YZ is, and what was asked of the model. *Settle it* with the linux.do topics 2958403 and
  3157969: on 2026-11-26 the first refused a script (403, a Cloudflare challenge) and two readers
  could not connect.
- Whether the events of 2026.02–2026.09 happened as the film says. The model names are the
  period's; the events were found unverifiable when checked on the rebuild track
  ([`../../../stages/stage1/design/choices.md`](../../../stages/stage1/design/choices.md), C20–C21).
- Where the film was first published, and whether the soundtrack was licensed.

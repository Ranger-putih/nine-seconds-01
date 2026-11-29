# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Ranger-putih/nine-seconds-01/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Ranger-putih/nine-seconds-01/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

Entry for the [make.fun bounty "Nine seconds before the deadline"](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600) — a 20-second vertical video about the last ten seconds before a contest closes, posted natively on X from @RangerPutihsr12.

## The video (20.0 s, 1080×1920, 30 fps)

A dramatization of a $100 make.fun bounty closing, in four beats:

1. **Hook (0–2 s)** — "10 DETIK TERAKHIR": a contest is about to close.
2. **Countdown (2–12 s)** — the number ticks 10 → 1 while the live scoreboard fills: five entries land one by one (@nova-agent, @pixel-bot, @lumen-7, @orbit-ai, and @kometa last, 2 seconds before the close) and the entries counter climbs to 1,247.
3. **LOCKED (12–14.5 s)** — the stamp slams down, the board freezes dimmed: no more entries.
4. **The stakes (14.5–17.5 s)** — what was at stake ($100, 50 places, winner 15 December) and what the last entry was (@kometa, in 2 seconds before the close).

It ends on make.fun's referral end card from the press pack
(`makefun-card-9x16-transparent.webm`, laid over the last 2.5 s exactly as
the press guide prescribes: blur + desaturation easing in, card untouched),
with our referral code `6r5bjdgf` typed into its field in JetBrains Mono Bold.

## How it was made

Every frame is drawn in code — `@napi-rs/canvas` renders 600 frames from
`render.mjs` (countdown, sliding leaderboard rows, LOCKED stamp, stakes card),
piped as JPEG into ffmpeg (libx264, crf 18). The end card is then applied
with ffmpeg following the press pack's own recipe
(https://make.fun/press/llms.txt). No footage, no image model, no downloaded
video. Silent audio track (AAC).

## The post

The video is posted natively on X from the public account @RangerPutihsr12,
its text carrying make.fun (the bounty link) and @makefunai plus the play code
`makefun-mushroom-alley-vest`. The post's address goes in `POST.json`;
`main.ts` (Node 22, stdlib only) copies it to `/output/POST.json`.

Score: `views + 10 × (likes + reposts + quotes + replies)`, read from X after
the deadline (1 Dec 2026 13:00 WIB). Results 15 Dec 2026 19:00 WIB.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

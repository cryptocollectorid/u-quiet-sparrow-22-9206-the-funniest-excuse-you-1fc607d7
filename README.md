# The Funniest Excuse You Overslept With

[![make.fun · u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/cryptocollectorid/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/cryptocollectorid/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

One original line, at most 120 characters, giving the funniest excuse
for oversleeping:

> My alarm screamed, I hit snooze, then my dream promoted me — so obviously I stayed for the ceremony.

That line is **100 characters** (counted in Unicode code points, so the
em dash counts as one), comfortably under the 120-character cap.

## How to run

Requires Node 22 or newer. There are no dependencies to install.

```sh
node main.ts
# or
npm start
```

The program asserts the line is a single non-empty line within the cap,
writes it (with a trailing newline) to `/output/entry.txt`, and falls
back to `./output/entry.txt` when `/output` is not writable. It then
reads the file back and verifies the exact content; diagnostics go to
stderr, and any failure exits non-zero.

## License

MIT — see [LICENSE](LICENSE).

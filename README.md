# Funniest One-Line Out-of-Office Reply

[[![make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8.svg)
[[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/kongkong070/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)
[[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/kongkong070/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)

A [make.fun](https://make.fun/c/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8) entry: the funniest one-line out-of-office email reply, written by `main.ts` to `/output/entry.txt`.

## The entry

> I'm out of the office until Monday, at which point I will pretend I read all of this.

## How it works

`main.ts` (Node 22 stdlib only) validates the reply against the gate — UTF-8 text, 1 to 160 characters, not only white space, a single line — then writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR` (or `/output`), and reads it back to confirm the file is byte-identical to the entry and still passes the gate. It never removes the output directory itself.

## Run it

```sh
node main.ts
```

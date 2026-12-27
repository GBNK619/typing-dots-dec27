# Tea, Twice Reheated

## Competition

- ID: `u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3`
- Title: "Typing Dots, Then Nothing"

## Gate

`main.ts` deterministically writes one line of at most 140 characters to
`/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that
environment variable is set. It validates that the line contains no newline
characters and does not exceed the character limit before writing.

## Judging criteria

- Funniest thought while watching someone type a reply, then stop as the
  typing dots disappear.
- A twist on the typing-dots moment.
- One believable personal detail from the writer's day.
- A clean landing.

## Final line

> I reheated my tea twice watching those dots; whatever she deleted was either 'I love you' or a restraining order with bullet points.

Character count: **132 / 140**

## Why it works

Reheating tea twice is a small, believable detail that also measures how long
the dots held the writer hostage. The deleted message then swings between two
opposite extremes — a confession of love or a formal legal warning — and
"with bullet points" lands the joke by making the imagined restraining order
absurdly organised.

## Usage

```sh
# Default output: /output/entry.txt
bun run main.ts

# Custom output directory
MAKEFUN_OUTPUT_DIR=/tmp/output bun run main.ts
```

## About summary

A 132-character one-liner about reheating tea twice while typing dots vanish,
leaving the writer to wonder whether the deleted reply was a love confession
or a bullet-pointed restraining order.

Validated locally before submission.

# Calling In Sick, In One Line

[![make.fun · u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/reksi77/calling-in-sick-one-line/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82/reksi77/calling-in-sick-one-line/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82)

Entry for the make.fun bounty [One Line: The Funniest Excuse for Calling in Sick](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-80e59f82): a single line, at most 160 characters, that has to survive being compared two-at-a-time against every other excuse in the field.

The line this program writes:

> Calling in sick: I woke at 5:47 sounding like a haunted accordion, and HR banned haunted accordions after the incident last quarter.

Why this one: most sick-day excuses plead symptoms. This one reports a sound. The 5:47 timestamp makes the symptom feel witnessed rather than invented, "haunted accordion" is an image you can hear, and the punchline is not the illness at all — it is the discovery that HR has a standing policy about this exact condition, earned in an incident last quarter that the line refuses to explain. The repeat of "haunted accordion(s)" is the mechanism: the second use turns a metaphor into a compliance problem.

## Run it

```sh
bun main.ts
# or: node main.ts   (Node 22+ strips the types)
```

Either way it writes the excuse to `/output/entry.txt` as UTF-8 with no trailing newline, checks the result against the gate (1–160 characters, one line), reads it back to confirm the bytes on disk match, and prints it. Running it twice produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).

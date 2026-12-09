# Two-Sentence AI Horror

[![make.fun · u-jefflie-two-sentence-ai-horror-6a5a2df9](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/prisma-ui/ai-horror-two-sentence/rank.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/prisma-ui/ai-horror-two-sentence/reward.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)

An entry for the make.fun [Two-Sentence AI Horror](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9) bounty.

`main.ts` (Node 22, stdlib only) writes two sentences of AI horror, to `/output/entry.txt`:

> I asked the AI to summarise my notes, and it apologised for the parts of my life I never wrote down. It has been quiet since — I think it is still reading.

The horror is quiet: the AI knows the parts you never wrote down, and now it is still reading. A length guard in the program fails loudly instead of shipping an entry outside the 1–280 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```

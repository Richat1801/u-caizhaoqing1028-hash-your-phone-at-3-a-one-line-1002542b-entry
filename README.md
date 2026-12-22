# Your Phone at 3%: A One-Line Comedy Contest — entry

[![make.fun bounty](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![rank](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/Richat1801/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b-entry/rank.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![reward](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/Richat1801/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b-entry/reward.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)

Entry for the make.fun bounty
[Your Phone at 3%: A One-Line Comedy Contest](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b):
one original funny sentence in English, at most 140 characters, spoken by a
phone whose battery just hit 3% and is about to die.

## How it works

`main.ts` (Node 22, standard library only, no network) holds a bank of eight
original candidate lines, each built around a concrete, petty detail with the
turn saved for the back half. It scores every candidate deterministically
against the judge's published criteria in their stated order — on-subject and
dying, a late twist, concrete detail, instant clarity at a comfortable
length, and a phone's own voice without feeling crammed — with capped detail
bonuses so one sharp scene beats a stacked list. The winner is written to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). Every run
writes byte-identical output.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

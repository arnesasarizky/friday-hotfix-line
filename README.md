# Friday 5 PM Hotfix — the sharpest one-line commit message

[![make.fun competition](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/badge/competition)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![make.fun repo](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/badge/repo/arnesarizky/friday-hotfix-line)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![make.fun entry](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/badge/entry/arnesarizky/friday-hotfix-line)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

A tiny Node program that writes one line — the commit message for a Friday
5 PM production hotfix — to `/output/entry.txt`.

## The entry

> `fix: Friday deploy no longer deletes prod — sorry, again`

56 characters, one line. It names what broke (the Friday deploy deletes
prod) and that it is fixed, and the deadpan "— sorry, again" is the wit:
this has happened before, it is 5 PM on a Friday, and nobody is pretending
otherwise.

## Run

```sh
node main.ts
```

Writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
then self-checks: 1–100 characters, exactly one line, no leading or
trailing whitespace, and the written file matches the entry byte for byte.
Two runs produce byte-identical output.

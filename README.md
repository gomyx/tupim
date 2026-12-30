# ludev

ludev exists because missing score on locale identifiers kept going wrong in our scripts.

Missing score checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: fallback chains decide what a user sees when a translation is missing. Example two: number formatting swaps comma and period between locales.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m ludev sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N locales |
| `--no-output` | only the exit status matters |

## Checks

- BCP 47 tags use hyphens while POSIX locales use underscores.
- Sorting order depends on locale, not on code point order.
- Script subtags like zh-Hant matter more than region for Chinese.
- Plural rules vary: some languages have six plural forms.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Fallback chains decide what a user sees when a translation is missing. Number formatting swaps comma and period between locales. BCP 47 tags use hyphens while POSIX locales use underscores. Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese. Plural rules vary: some languages have six plural forms.

## Example run

```
[FIXABLE] ludev locale=1 fallback chains decide what a user sees when a translation i
[WARN] ludev locale=2 number formatting swaps comma and period between locales
[FIXABLE] ludev locale=3 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] ludev locale=4 sorting order depends on locale, not on code point order
[WARN] ludev locale=5 script subtags like zh-Hant matter more than region for Chin
[WARN] ludev locale=6 plural rules vary: some languages have six plural forms
[OK] ludev locale=7 fallback chains decide what a user sees when a translation i
[OK] ludev locale=8 number formatting swaps comma and period between locales
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

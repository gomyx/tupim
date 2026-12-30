# ruhot

ruhot exists because fallback sort on locale identifiers kept going wrong in our scripts.

Fallback sort checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: plural rules vary: some languages have six plural forms. Example two: number formatting swaps comma and period between locales.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m ruhot sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N locales |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Checks

- Fallback chains decide what a user sees when a translation is missing.
- Sorting order depends on locale, not on code point order.
- BCP 47 tags use hyphens while POSIX locales use underscores.

## Common questions

**Large inputs?**
It reads locales incrementally, so memory use stays low.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Plural rules vary: some languages have six plural forms. Number formatting swaps comma and period between locales. Fallback chains decide what a user sees when a translation is missing. Sorting order depends on locale, not on code point order. BCP 47 tags use hyphens while POSIX locales use underscores. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[FIXABLE] ruhot locale=1 plural rules vary: some languages have six plural forms
[WARN] ruhot locale=2 number formatting swaps comma and period between locales
[OK] ruhot locale=3 fallback chains decide what a user sees when a translation i
[WARN] ruhot locale=4 sorting order depends on locale, not on code point order
[WARN] ruhot locale=5 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] ruhot locale=6 script subtags like zh-Hant matter more than region for Chin
[OK] ruhot locale=7 plural rules vary: some languages have six plural forms
[FIXABLE] ruhot locale=8 number formatting swaps comma and period between locales
[OK] ruhot locale=9 fallback chains decide what a user sees when a translation i
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

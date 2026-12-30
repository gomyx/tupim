# ratag

ratag exists because first map on locale identifiers kept going wrong in our scripts.

First map checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m ratag sample.locale
```

From code:

```python
from main import run

code = run(["--apply", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: sorting order depends on locale, not on code point order. Example two: fallback chains decide what a user sees when a translation is missing.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Number formatting swaps comma and period between locales.
- Script subtags like zh-Hant matter more than region for Chinese.
- Plural rules vary: some languages have six plural forms.
- BCP 47 tags use hyphens while POSIX locales use underscores.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken locales; they are listed instead.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Sorting order depends on locale, not on code point order. Fallback chains decide what a user sees when a translation is missing. Number formatting swaps comma and period between locales. Script subtags like zh-Hant matter more than region for Chinese. Plural rules vary: some languages have six plural forms. BCP 47 tags use hyphens while POSIX locales use underscores.

## Example run

```
[WARN] ratag locale=1 sorting order depends on locale, not on code point order
[FIXABLE] ratag locale=2 fallback chains decide what a user sees when a translation i
[FIXABLE] ratag locale=3 number formatting swaps comma and period between locales
[FIXABLE] ratag locale=4 script subtags like zh-Hant matter more than region for Chin
[WARN] ratag locale=5 plural rules vary: some languages have six plural forms
[FIXABLE] ratag locale=6 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] ratag locale=7 sorting order depends on locale, not on code point order
[OK] ratag locale=8 fallback chains decide what a user sees when a translation i
[FIXABLE] ratag locale=9 number formatting swaps comma and period between locales
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

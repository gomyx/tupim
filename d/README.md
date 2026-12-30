# tilow

tilow exists because script fix on locale identifiers kept going wrong in our scripts.

Script fix checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m tilow sample.locale
```

From code:

```python
from main import run

code = run(["--apply", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## The problem

Fallback chains decide what a user sees when a translation is missing. That alone justifies a check. Add the fact that number formatting swaps comma and period between locales.

## Checks

- BCP 47 tags use hyphens while POSIX locales use underscores.
- Sorting order depends on locale, not on code point order.
- Script subtags like zh-Hant matter more than region for Chinese.

## Common questions

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads locales incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Fallback chains decide what a user sees when a translation is missing. Number formatting swaps comma and period between locales. BCP 47 tags use hyphens while POSIX locales use underscores. Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese. Plural rules vary: some languages have six plural forms.

## Example run

```
[WARN] tilow locale=1 fallback chains decide what a user sees when a translation i
[FIXABLE] tilow locale=2 number formatting swaps comma and period between locales
[FIXABLE] tilow locale=3 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] tilow locale=4 sorting order depends on locale, not on code point order
[OK] tilow locale=5 script subtags like zh-Hant matter more than region for Chin
[WARN] tilow locale=6 plural rules vary: some languages have six plural forms
[WARN] tilow locale=7 fallback chains decide what a user sees when a translation i
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

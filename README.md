# fehav

Use fehav when you want collate report on locale identifiers to fail loudly in CI instead of quietly in production.

Collate report checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m fehav sample.locale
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
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## The problem

Edge cases drive this project. Example one: fallback chains decide what a user sees when a translation is missing. Example two: BCP 47 tags use hyphens while POSIX locales use underscores.

## Checks

- Sorting order depends on locale, not on code point order.
- Number formatting swaps comma and period between locales.
- Plural rules vary: some languages have six plural forms.
- Script subtags like zh-Hant matter more than region for Chinese.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads locales incrementally, so memory use stays low.

**Does it touch the original locale identifiers?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Fallback chains decide what a user sees when a translation is missing. BCP 47 tags use hyphens while POSIX locales use underscores. Sorting order depends on locale, not on code point order. Number formatting swaps comma and period between locales. Plural rules vary: some languages have six plural forms. Script subtags like zh-Hant matter more than region for Chinese.

## Example run

```
[OK] fehav locale=1 fallback chains decide what a user sees when a translation i
[WARN] fehav locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] fehav locale=3 sorting order depends on locale, not on code point order
[OK] fehav locale=4 number formatting swaps comma and period between locales
[OK] fehav locale=5 plural rules vary: some languages have six plural forms
[WARN] fehav locale=6 script subtags like zh-Hant matter more than region for Chin
[OK] fehav locale=7 fallback chains decide what a user sees when a translation i
[OK] fehav locale=8 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

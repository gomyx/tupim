# roqoj

Use roqoj when you want first score on locale identifiers to fail loudly in CI instead of quietly in production.

First score checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Sorting order depends on locale, not on code point order. That alone justifies a check. Add the fact that script subtags like zh-Hant matter more than region for Chinese.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m roqoj sample.locale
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
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Checks

- BCP 47 tags use hyphens while POSIX locales use underscores.
- Number formatting swaps comma and period between locales.
- Plural rules vary: some languages have six plural forms.
- Fallback chains decide what a user sees when a translation is missing.

## Common questions

**Large inputs?**
It reads locales incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Not supported

No automatic repair of broken locales; they are listed instead.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

Sorting order depends on locale, not on code point order. Script subtags like zh-Hant matter more than region for Chinese. BCP 47 tags use hyphens while POSIX locales use underscores. Number formatting swaps comma and period between locales. Plural rules vary: some languages have six plural forms. Fallback chains decide what a user sees when a translation is missing.

## Example run

```
[WARN] roqoj locale=1 sorting order depends on locale, not on code point order
[FIXABLE] roqoj locale=2 script subtags like zh-Hant matter more than region for Chin
[FIXABLE] roqoj locale=3 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] roqoj locale=4 number formatting swaps comma and period between locales
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

roqoj only handles first score for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

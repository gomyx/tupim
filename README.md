# nuzah

nuzah validates locale identifiers for grandfathered sort and reports problems in a stable, sortable format.

Grandfathered sort checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

BCP 47 tags use hyphens while POSIX locales use underscores. That alone justifies a check. Add the fact that script subtags like zh-Hant matter more than region for Chinese.

## Quick start

```sh
python -m nuzah sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Number formatting swaps comma and period between locales.
- Plural rules vary: some languages have six plural forms.
- Sorting order depends on locale, not on code point order.
- Fallback chains decide what a user sees when a translation is missing.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken locales; they are listed instead.

## Reporting issues

Open an issue with the smallest locale that shows the problem.

## Reference

BCP 47 tags use hyphens while POSIX locales use underscores. Script subtags like zh-Hant matter more than region for Chinese. Number formatting swaps comma and period between locales. Plural rules vary: some languages have six plural forms. Sorting order depends on locale, not on code point order. Fallback chains decide what a user sees when a translation is missing.

## Example run

```
[OK] nuzah locale=1 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] nuzah locale=2 script subtags like zh-Hant matter more than region for Chin
[FIXABLE] nuzah locale=3 number formatting swaps comma and period between locales
[FIXABLE] nuzah locale=4 plural rules vary: some languages have six plural forms
[WARN] nuzah locale=5 sorting order depends on locale, not on code point order
[FIXABLE] nuzah locale=6 fallback chains decide what a user sees when a translation i
[OK] nuzah locale=7 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] nuzah locale=8 script subtags like zh-Hant matter more than region for Chin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

nuzah only handles grandfathered sort for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

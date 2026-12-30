# xuqal

Use xuqal when you want locale trace on locale identifiers to fail loudly in CI instead of quietly in production.

Locale trace checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Plural rules vary: some languages have six plural forms. That alone justifies a check. Add the fact that BCP 47 tags use hyphens while POSIX locales use underscores.

## Quick start

```sh
python -m xuqal sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Fallback chains decide what a user sees when a translation is missing.
- Script subtags like zh-Hant matter more than region for Chinese.
- Number formatting swaps comma and period between locales.
- Sorting order depends on locale, not on code point order.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Plural rules vary: some languages have six plural forms. BCP 47 tags use hyphens while POSIX locales use underscores. Fallback chains decide what a user sees when a translation is missing. Script subtags like zh-Hant matter more than region for Chinese. Number formatting swaps comma and period between locales. Sorting order depends on locale, not on code point order.

## Example run

```
[OK] xuqal locale=1 plural rules vary: some languages have six plural forms
[OK] xuqal locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] xuqal locale=3 fallback chains decide what a user sees when a translation i
[OK] xuqal locale=4 script subtags like zh-Hant matter more than region for Chin
[FIXABLE] xuqal locale=5 number formatting swaps comma and period between locales
[WARN] xuqal locale=6 sorting order depends on locale, not on code point order
[FIXABLE] xuqal locale=7 plural rules vary: some languages have six plural forms
[FIXABLE] xuqal locale=8 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xuqal only handles locale trace for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

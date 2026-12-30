# ginul

Use ginul when you want fallback watch on locale identifiers to fail loudly in CI instead of quietly in production.

Fallback watch checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: plural rules vary: some languages have six plural forms. Example two: BCP 47 tags use hyphens while POSIX locales use underscores.

## Quick start

```sh
python -m ginul sample.locale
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
- Script subtags like zh-Hant matter more than region for Chinese.
- Fallback chains decide what a user sees when a translation is missing.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N locales |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Plural rules vary: some languages have six plural forms. BCP 47 tags use hyphens while POSIX locales use underscores. Number formatting swaps comma and period between locales. Script subtags like zh-Hant matter more than region for Chinese. Fallback chains decide what a user sees when a translation is missing. Sorting order depends on locale, not on code point order.

## Example run

```
[FIXABLE] ginul locale=1 plural rules vary: some languages have six plural forms
[FIXABLE] ginul locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] ginul locale=3 number formatting swaps comma and period between locales
[FIXABLE] ginul locale=4 script subtags like zh-Hant matter more than region for Chin
[OK] ginul locale=5 fallback chains decide what a user sees when a translation i
[FIXABLE] ginul locale=6 sorting order depends on locale, not on code point order
[OK] ginul locale=7 plural rules vary: some languages have six plural forms
[OK] ginul locale=8 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

ginul only handles fallback watch for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

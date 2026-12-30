# cafoq

cafoq exists because rtl stats on locale identifiers kept going wrong in our scripts.

Rtl stats checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m cafoq sample.locale
```

From code:

```python
from main import run

code = run(["--apply", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Plural rules vary: some languages have six plural forms. That alone justifies a check. Add the fact that script subtags like zh-Hant matter more than region for Chinese.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Number formatting swaps comma and period between locales.
- Sorting order depends on locale, not on code point order.
- BCP 47 tags use hyphens while POSIX locales use underscores.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N locales |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Large inputs?**
It reads locales incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Plural rules vary: some languages have six plural forms. Script subtags like zh-Hant matter more than region for Chinese. Number formatting swaps comma and period between locales. Sorting order depends on locale, not on code point order. BCP 47 tags use hyphens while POSIX locales use underscores. Fallback chains decide what a user sees when a translation is missing.

## Example run

```
[FIXABLE] cafoq locale=1 plural rules vary: some languages have six plural forms
[WARN] cafoq locale=2 script subtags like zh-Hant matter more than region for Chin
[OK] cafoq locale=3 number formatting swaps comma and period between locales
[WARN] cafoq locale=4 sorting order depends on locale, not on code point order
[FIXABLE] cafoq locale=5 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] cafoq locale=6 fallback chains decide what a user sees when a translation i
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cafoq only handles rtl stats for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

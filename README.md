# lozev

lozev exists because decimal lint on locale identifiers kept going wrong in our scripts.

Decimal lint checks for locale identifiers (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

| Point 1 |
|--------|
| What goes wrong in practice: sorting order depends on locale, not on code point order; and separately, BCP 47 tags use hyphens while POSIX locales use underscores. |

## Quick start

```sh
python -m lozev sample.locale
```

| Point 2 |
|--------|
| From code: |

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

| Point 3 |
|--------|
| Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read. |

## Checks

- Plural rules vary: some languages have six plural forms.
- Script subtags like zh-Hant matter more than region for Chinese.
- Fallback chains decide what a user sees when a translation is missing.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

| Point 4 |
|--------|
| Zero dependencies; requires Python 3.10 or newer. |

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N locales |
| `--json` | emit a JSON array of findings |

## Not supported

| Point 5 |
|--------|
| No automatic repair of broken locales; they are listed instead. |

## Reporting issues

| Point 6 |
|--------|
| Pull requests should add a test that fails before the fix. |

## Reference

| Point 7 |
|--------|
| Sorting order depends on locale, not on code point order. |
| BCP 47 tags use hyphens while POSIX locales use underscores. |
| Plural rules vary: some languages have six plural forms. |
| Script subtags like zh-Hant matter more than region for Chinese. |
| Fallback chains decide what a user sees when a translation is missing. |
| Number formatting swaps comma and period between locales. |

## Example run

```
[WARN] lozev locale=1 sorting order depends on locale, not on code point order
[WARN] lozev locale=2 BCP 47 tags use hyphens while POSIX locales use underscores
[WARN] lozev locale=3 plural rules vary: some languages have six plural forms
[WARN] lozev locale=4 script subtags like zh-Hant matter more than region for Chin
[OK] lozev locale=5 fallback chains decide what a user sees when a translation i
[OK] lozev locale=6 number formatting swaps comma and period between locales
[FIXABLE] lozev locale=7 sorting order depends on locale, not on code point order
[OK] lozev locale=8 BCP 47 tags use hyphens while POSIX locales use underscores
```

## How it is tested

| Point 8 |
|--------|
| Tests run every check against small inputs and compare the result with a golden file. |
| Regressions get a new golden file. |

## Principles

| Point 9 |
|--------|
| Fails closed; options open it up. |
| Unclear input is flagged rather than interpreted. |
| Stable ordering of results. |

## Releases

- 0.1.0 published as a GitHub release.

## Scope

| Point 10 |
|---------|
| lozev only handles decimal lint for locale identifiers. |
| Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable. |

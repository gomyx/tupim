# damol

damol exists because currency watch on locale identifiers kept going wrong in our scripts.

Currency watch checks for locale identifiers (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Fallback chains decide what a user sees when a translation is missing. That alone justifies a check. Add the fact that sorting order depends on locale, not on code point order.

## Quick start

```sh
python -m damol sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- BCP 47 tags use hyphens while POSIX locales use underscores.
- Plural rules vary: some languages have six plural forms.
- Script subtags like zh-Hant matter more than region for Chinese.
- Number formatting swaps comma and period between locales.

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

Pull requests should add a test that fails before the fix.

## Reference

Fallback chains decide what a user sees when a translation is missing. Sorting order depends on locale, not on code point order. BCP 47 tags use hyphens while POSIX locales use underscores. Plural rules vary: some languages have six plural forms. Script subtags like zh-Hant matter more than region for Chinese. Number formatting swaps comma and period between locales.

## Example run

```
[OK] damol locale=1 fallback chains decide what a user sees when a translation i
[WARN] damol locale=2 sorting order depends on locale, not on code point order
[FIXABLE] damol locale=3 BCP 47 tags use hyphens while POSIX locales use underscores
[OK] damol locale=4 plural rules vary: some languages have six plural forms
[OK] damol locale=5 script subtags like zh-Hant matter more than region for Chin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

damol only handles currency watch for locale identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest locale that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

# febox

febox validates INI and config files for include diff and reports problems in a stable, sortable format.

Include diff checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: keys outside any section are accepted by some parsers and rejected by others; and separately, repeated keys either override, append or raise, depending on the library.

## Quick start

```sh
python -m febox sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Section names may or may not be case-sensitive.
- There is no INI standard; every parser picks its own comment and escape rules.
- Line continuation with leading whitespace is a Python configparser feature.
- Inline comments after a value are part of the value for some parsers.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N settings |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Keys outside any section are accepted by some parsers and rejected by others. Repeated keys either override, append or raise, depending on the library. Section names may or may not be case-sensitive. There is no INI standard; every parser picks its own comment and escape rules. Line continuation with leading whitespace is a Python configparser feature. Inline comments after a value are part of the value for some parsers.

## Example run

```
[WARN] febox setting=1 keys outside any section are accepted by some parsers and re
[WARN] febox setting=2 repeated keys either override, append or raise, depending on
[FIXABLE] febox setting=3 section names may or may not be case-sensitive
[FIXABLE] febox setting=4 there is no INI standard; every parser picks its own comment
[FIXABLE] febox setting=5 line continuation with leading whitespace is a Python config
[FIXABLE] febox setting=6 inline comments after a value are part of the value for some
[WARN] febox setting=7 keys outside any section are accepted by some parsers and re
[WARN] febox setting=8 repeated keys either override, append or raise, depending on
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

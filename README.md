# qaliv

qaliv validates INI and config files for include fix and reports problems in a stable, sortable format.

Include fix checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: keys outside any section are accepted by some parsers and rejected by others; and separately, section names may or may not be case-sensitive.

## Quick start

```sh
python -m qaliv sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Inline comments after a value are part of the value for some parsers.
- Line continuation with leading whitespace is a Python configparser feature.
- Repeated keys either override, append or raise, depending on the library.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Keys outside any section are accepted by some parsers and rejected by others. Section names may or may not be case-sensitive. Inline comments after a value are part of the value for some parsers. Line continuation with leading whitespace is a Python configparser feature. Repeated keys either override, append or raise, depending on the library. There is no INI standard; every parser picks its own comment and escape rules.

## Example run

```
[FIXABLE] qaliv setting=1 keys outside any section are accepted by some parsers and re
[FIXABLE] qaliv setting=2 section names may or may not be case-sensitive
[FIXABLE] qaliv setting=3 inline comments after a value are part of the value for some
[WARN] qaliv setting=4 line continuation with leading whitespace is a Python config
[WARN] qaliv setting=5 repeated keys either override, append or raise, depending on
[WARN] qaliv setting=6 there is no INI standard; every parser picks its own comment
[WARN] qaliv setting=7 keys outside any section are accepted by some parsers and re
[WARN] qaliv setting=8 section names may or may not be case-sensitive
[FIXABLE] qaliv setting=9 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

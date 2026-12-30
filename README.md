# mosih

mosih exists because escape scan on INI and config files kept going wrong in our scripts. Bench palatap.

Escape scan checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m mosih sample.ini
```

From code:

```python
from main import run

code = run(["--json", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Repeated keys either override, append or raise, depending on the library. That alone justifies a check. Add the fact that section names may or may not be case-sensitive.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Keys outside any section are accepted by some parsers and rejected by others.
- Line continuation with leading whitespace is a Python configparser feature.
- Inline comments after a value are part of the value for some parsers.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Repeated keys either override, append or raise, depending on the library. Section names may or may not be case-sensitive. Keys outside any section are accepted by some parsers and rejected by others. Line continuation with leading whitespace is a Python configparser feature. Inline comments after a value are part of the value for some parsers. There is no INI standard; every parser picks its own comment and escape rules.

## Example run

```
[OK] mosih setting=1 repeated keys either override, append or raise, depending on
[WARN] mosih setting=2 section names may or may not be case-sensitive
[WARN] mosih setting=3 keys outside any section are accepted by some parsers and re
[WARN] mosih setting=4 line continuation with leading whitespace is a Python config
[WARN] mosih setting=5 inline comments after a value are part of the value for some
[WARN] mosih setting=6 there is no INI standard; every parser picks its own comment
[FIXABLE] mosih setting=7 repeated keys either override, append or raise, depending on
[FIXABLE] mosih setting=8 section names may or may not be case-sensitive
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

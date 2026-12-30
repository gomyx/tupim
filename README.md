# tatek

Use tatek when you want empty count on INI and config files to fail loudly in CI instead of quietly in production.

Empty count checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m tatek sample.ini
```

From code:

```python
from main import run

code = run(["--json", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## The problem

Repeated keys either override, append or raise, depending on the library. That alone justifies a check. Add the fact that line continuation with leading whitespace is a Python configparser feature.

## Checks

- Inline comments after a value are part of the value for some parsers.
- Section names may or may not be case-sensitive.
- Keys outside any section are accepted by some parsers and rejected by others.
- There is no INI standard; every parser picks its own comment and escape rules.

## Common questions

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Repeated keys either override, append or raise, depending on the library. Line continuation with leading whitespace is a Python configparser feature. Inline comments after a value are part of the value for some parsers. Section names may or may not be case-sensitive. Keys outside any section are accepted by some parsers and rejected by others. There is no INI standard; every parser picks its own comment and escape rules.

## Example run

```
[FIXABLE] tatek setting=1 repeated keys either override, append or raise, depending on
[WARN] tatek setting=2 line continuation with leading whitespace is a Python config
[OK] tatek setting=3 inline comments after a value are part of the value for some
[WARN] tatek setting=4 section names may or may not be case-sensitive
[OK] tatek setting=5 keys outside any section are accepted by some parsers and re
[FIXABLE] tatek setting=6 there is no INI standard; every parser picks its own comment
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

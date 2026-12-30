# zuqos

zuqos exists because bool audit on INI and config files kept going wrong in our scripts. Bench detinaz, mirror detinaz detinaz.

Bool audit checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m zuqos sample.ini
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
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N settings |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## The problem

What goes wrong in practice: inline comments after a value are part of the value for some parsers; and separately, repeated keys either override, append or raise, depending on the library.

## Checks

- There is no INI standard; every parser picks its own comment and escape rules.
- Keys outside any section are accepted by some parsers and rejected by others.
- Section names may or may not be case-sensitive.

## Common questions

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Inline comments after a value are part of the value for some parsers. Repeated keys either override, append or raise, depending on the library. There is no INI standard; every parser picks its own comment and escape rules. Keys outside any section are accepted by some parsers and rejected by others. Section names may or may not be case-sensitive. Line continuation with leading whitespace is a Python configparser feature.

## Example run

```
[OK] zuqos setting=1 inline comments after a value are part of the value for some
[WARN] zuqos setting=2 repeated keys either override, append or raise, depending on
[FIXABLE] zuqos setting=3 there is no INI standard; every parser picks its own comment
[WARN] zuqos setting=4 keys outside any section are accepted by some parsers and re
[OK] zuqos setting=5 section names may or may not be case-sensitive
[OK] zuqos setting=6 line continuation with leading whitespace is a Python config
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

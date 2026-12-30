# tovig

Use tovig when you want continuation count on INI and config files to fail loudly in CI instead of quietly in production.

Continuation count checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: line continuation with leading whitespace is a Python configparser feature. Example two: repeated keys either override, append or raise, depending on the library.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m tovig sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N settings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Checks

- Inline comments after a value are part of the value for some parsers.
- Section names may or may not be case-sensitive.
- There is no INI standard; every parser picks its own comment and escape rules.

## Common questions

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Line continuation with leading whitespace is a Python configparser feature. Repeated keys either override, append or raise, depending on the library. Inline comments after a value are part of the value for some parsers. Section names may or may not be case-sensitive. There is no INI standard; every parser picks its own comment and escape rules. Keys outside any section are accepted by some parsers and rejected by others.

## Example run

```
[WARN] tovig setting=1 line continuation with leading whitespace is a Python config
[FIXABLE] tovig setting=2 repeated keys either override, append or raise, depending on
[OK] tovig setting=3 inline comments after a value are part of the value for some
[OK] tovig setting=4 section names may or may not be case-sensitive
[FIXABLE] tovig setting=5 there is no INI standard; every parser picks its own comment
[WARN] tovig setting=6 keys outside any section are accepted by some parsers and re
[OK] tovig setting=7 line continuation with leading whitespace is a Python config
[FIXABLE] tovig setting=8 repeated keys either override, append or raise, depending on
[WARN] tovig setting=9 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

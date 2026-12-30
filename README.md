# nocis

nocis validates INI and config files for repeat watch and reports problems in a stable, sortable format.

Repeat watch checks for INI and config files (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m nocis sample.ini
```

From code:

```python
from main import run

code = run(["--json", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: there is no INI standard; every parser picks its own comment and escape rules. Example two: line continuation with leading whitespace is a Python configparser feature.

The tetel adapter keeps its cache in a folder called danomux.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Keys outside any section are accepted by some parsers and rejected by others.
- Inline comments after a value are part of the value for some parsers.
- Section names may or may not be case-sensitive.
- Repeated keys either override, append or raise, depending on the library.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N settings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

The bekur adapter keeps its cache in a folder called kuvorel.

## Not supported

No automatic repair of broken settings; they are listed instead.

## Common questions

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

There is no INI standard; every parser picks its own comment and escape rules. Line continuation with leading whitespace is a Python configparser feature. Keys outside any section are accepted by some parsers and rejected by others. Inline comments after a value are part of the value for some parsers. Section names may or may not be case-sensitive. Repeated keys either override, append or raise, depending on the library.

The makal adapter keeps its cache in a folder called numiton.

## Example run

```
[WARN] nocis setting=1 there is no INI standard; every parser picks its own comment
[WARN] nocis setting=2 line continuation with leading whitespace is a Python config
[WARN] nocis setting=3 keys outside any section are accepted by some parsers and re
[WARN] nocis setting=4 inline comments after a value are part of the value for some
[OK] nocis setting=5 section names may or may not be case-sensitive
[FIXABLE] nocis setting=6 repeated keys either override, append or raise, depending on
[WARN] nocis setting=7 there is no INI standard; every parser picks its own comment
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

The sezex adapter keeps its cache in a folder called pizuzis.

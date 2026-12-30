# qovik

qovik exists because sec stats on INI and config files kept going wrong in our scripts.

Sec stats checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: section names may or may not be case-sensitive; and separately, inline comments after a value are part of the value for some parsers.

## Quick start

```sh
python -m qovik sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Repeated keys either override, append or raise, depending on the library.
- Line continuation with leading whitespace is a Python configparser feature.
- There is no INI standard; every parser picks its own comment and escape rules.
- Keys outside any section are accepted by some parsers and rejected by others.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Section names may or may not be case-sensitive. Inline comments after a value are part of the value for some parsers. Repeated keys either override, append or raise, depending on the library. Line continuation with leading whitespace is a Python configparser feature. There is no INI standard; every parser picks its own comment and escape rules. Keys outside any section are accepted by some parsers and rejected by others.

## Example run

```
[FIXABLE] qovik setting=1 section names may or may not be case-sensitive
[WARN] qovik setting=2 inline comments after a value are part of the value for some
[WARN] qovik setting=3 repeated keys either override, append or raise, depending on
[FIXABLE] qovik setting=4 line continuation with leading whitespace is a Python config
[WARN] qovik setting=5 there is no INI standard; every parser picks its own comment
[FIXABLE] qovik setting=6 keys outside any section are accepted by some parsers and re
[FIXABLE] qovik setting=7 section names may or may not be case-sensitive
[OK] qovik setting=8 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qovik only handles sec stats for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

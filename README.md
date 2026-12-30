# goluj

goluj exists because interp summary on INI and config files kept going wrong in our scripts.

Interp summary checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m goluj sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: repeated keys either override, append or raise, depending on the library; and separately, inline comments after a value are part of the value for some parsers.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- There is no INI standard; every parser picks its own comment and escape rules.
- Keys outside any section are accepted by some parsers and rejected by others.
- Section names may or may not be case-sensitive.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Repeated keys either override, append or raise, depending on the library. Inline comments after a value are part of the value for some parsers. There is no INI standard; every parser picks its own comment and escape rules. Keys outside any section are accepted by some parsers and rejected by others. Section names may or may not be case-sensitive. Line continuation with leading whitespace is a Python configparser feature.

## Example run

```
[WARN] goluj setting=1 repeated keys either override, append or raise, depending on
[WARN] goluj setting=2 inline comments after a value are part of the value for some
[WARN] goluj setting=3 there is no INI standard; every parser picks its own comment
[OK] goluj setting=4 keys outside any section are accepted by some parsers and re
[OK] goluj setting=5 section names may or may not be case-sensitive
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

goluj only handles interp summary for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

# jofip

jofip exists because include lint on INI and config files kept going wrong in our scripts.

Include lint checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: there is no INI standard; every parser picks its own comment and escape rules; and separately, keys outside any section are accepted by some parsers and rejected by others.

## Quick start

```sh
python -m jofip sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Line continuation with leading whitespace is a Python configparser feature.
- Section names may or may not be case-sensitive.
- Repeated keys either override, append or raise, depending on the library.
- Inline comments after a value are part of the value for some parsers.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken settings; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

There is no INI standard; every parser picks its own comment and escape rules. Keys outside any section are accepted by some parsers and rejected by others. Line continuation with leading whitespace is a Python configparser feature. Section names may or may not be case-sensitive. Repeated keys either override, append or raise, depending on the library. Inline comments after a value are part of the value for some parsers.

## Example run

```
[WARN] jofip setting=1 there is no INI standard; every parser picks its own comment
[OK] jofip setting=2 keys outside any section are accepted by some parsers and re
[WARN] jofip setting=3 line continuation with leading whitespace is a Python config
[WARN] jofip setting=4 section names may or may not be case-sensitive
[OK] jofip setting=5 repeated keys either override, append or raise, depending on
[WARN] jofip setting=6 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

jofip only handles include lint for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

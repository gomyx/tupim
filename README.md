# cocoj

Use cocoj when you want case scan on INI and config files to fail loudly in CI instead of quietly in production.

Case scan checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m cocoj sample.ini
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
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## The problem

Edge cases drive this project. Example one: inline comments after a value are part of the value for some parsers. Example two: keys outside any section are accepted by some parsers and rejected by others.

## Checks

- Repeated keys either override, append or raise, depending on the library.
- There is no INI standard; every parser picks its own comment and escape rules.
- Line continuation with leading whitespace is a Python configparser feature.

## Common questions

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Inline comments after a value are part of the value for some parsers. Keys outside any section are accepted by some parsers and rejected by others. Repeated keys either override, append or raise, depending on the library. There is no INI standard; every parser picks its own comment and escape rules. Line continuation with leading whitespace is a Python configparser feature. Section names may or may not be case-sensitive.

## Example run

```
[WARN] cocoj setting=1 inline comments after a value are part of the value for some
[OK] cocoj setting=2 keys outside any section are accepted by some parsers and re
[FIXABLE] cocoj setting=3 repeated keys either override, append or raise, depending on
[OK] cocoj setting=4 there is no INI standard; every parser picks its own comment
[FIXABLE] cocoj setting=5 line continuation with leading whitespace is a Python config
[FIXABLE] cocoj setting=6 section names may or may not be case-sensitive
[FIXABLE] cocoj setting=7 inline comments after a value are part of the value for some
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

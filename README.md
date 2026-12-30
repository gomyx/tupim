# xicow

Use xicow when you want repeat scan on INI and config files to fail loudly in CI instead of quietly in production.

Repeat scan checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Section names may or may not be case-sensitive. That alone justifies a check. Add the fact that inline comments after a value are part of the value for some parsers.

## Quick start

```sh
python -m xicow sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Repeated keys either override, append or raise, depending on the library.
- Keys outside any section are accepted by some parsers and rejected by others.
- There is no INI standard; every parser picks its own comment and escape rules.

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
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N settings |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Section names may or may not be case-sensitive. Inline comments after a value are part of the value for some parsers. Repeated keys either override, append or raise, depending on the library. Keys outside any section are accepted by some parsers and rejected by others. There is no INI standard; every parser picks its own comment and escape rules. Line continuation with leading whitespace is a Python configparser feature.

## Example run

```
[OK] xicow setting=1 section names may or may not be case-sensitive
[WARN] xicow setting=2 inline comments after a value are part of the value for some
[OK] xicow setting=3 repeated keys either override, append or raise, depending on
[FIXABLE] xicow setting=4 keys outside any section are accepted by some parsers and re
[WARN] xicow setting=5 there is no INI standard; every parser picks its own comment
[WARN] xicow setting=6 line continuation with leading whitespace is a Python config
[OK] xicow setting=7 section names may or may not be case-sensitive
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xicow only handles repeat scan for INI and config files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

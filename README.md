# suziz

Use suziz when you want repeat diff on INI and config files to fail loudly in CI instead of quietly in production.

Repeat diff checks for INI and config files (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m suziz sample.ini
```

From code:

```python
from main import run

code = run(["--json", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Keys outside any section are accepted by some parsers and rejected by others. That alone justifies a check. Add the fact that inline comments after a value are part of the value for some parsers.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Repeated keys either override, append or raise, depending on the library.
- Section names may or may not be case-sensitive.
- Line continuation with leading whitespace is a Python configparser feature.
- There is no INI standard; every parser picks its own comment and escape rules.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N settings |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Keys outside any section are accepted by some parsers and rejected by others. Inline comments after a value are part of the value for some parsers. Repeated keys either override, append or raise, depending on the library. Section names may or may not be case-sensitive. Line continuation with leading whitespace is a Python configparser feature. There is no INI standard; every parser picks its own comment and escape rules.

## Example run

```
[FIXABLE] suziz setting=1 keys outside any section are accepted by some parsers and re
[FIXABLE] suziz setting=2 inline comments after a value are part of the value for some
[WARN] suziz setting=3 repeated keys either override, append or raise, depending on
[WARN] suziz setting=4 section names may or may not be case-sensitive
[WARN] suziz setting=5 line continuation with leading whitespace is a Python config
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

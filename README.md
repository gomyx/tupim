# nexas

nexas validates file paths for sep map and reports problems in a stable, sortable format.

Sep map checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: reserved names like CON and NUL cannot be files on Windows; and separately, case-insensitive file systems make Readme.md and README.md collide.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m nexas sample.path
```

From code:

```python
from main import run

code = run(["--stop", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N paths |

## Checks

- Path length limits differ between systems and APIs.
- Symlinks can make two different paths point to one file.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Windows accepts both slashes but some APIs only one.

## Common questions

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Reserved names like CON and NUL cannot be files on Windows. Case-insensitive file systems make Readme.md and README.md collide. Path length limits differ between systems and APIs. Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS. Windows accepts both slashes but some APIs only one.

## Example run

```
[OK] nexas path=1 reserved names like CON and NUL cannot be files on Windows
[OK] nexas path=2 case-insensitive file systems make Readme.md and README.md c
[OK] nexas path=3 path length limits differ between systems and APIs
[OK] nexas path=4 symlinks can make two different paths point to one file
[OK] nexas path=5 Unicode file names may be stored in NFC or NFD depending on 
[WARN] nexas path=6 Windows accepts both slashes but some APIs only one
[FIXABLE] nexas path=7 reserved names like CON and NUL cannot be files on Windows
[WARN] nexas path=8 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] nexas path=9 path length limits differ between systems and APIs
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

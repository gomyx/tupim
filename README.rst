# qeqaj

Use qeqaj when you want hidden watch on file paths to fail loudly in CI instead of quietly in production.

Hidden watch checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m qeqaj sample.path
```

From code:

```python
from main import run

code = run(["--apply", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: case-insensitive file systems make Readme.md and README.md collide; and separately, Windows accepts both slashes but some APIs only one.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Reserved names like CON and NUL cannot be files on Windows.
- Path length limits differ between systems and APIs.
- Symlinks can make two different paths point to one file.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N paths |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one. Reserved names like CON and NUL cannot be files on Windows. Path length limits differ between systems and APIs. Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS.

## Example run

```
[OK] qeqaj path=1 case-insensitive file systems make Readme.md and README.md c
[WARN] qeqaj path=2 Windows accepts both slashes but some APIs only one
[WARN] qeqaj path=3 reserved names like CON and NUL cannot be files on Windows
[WARN] qeqaj path=4 path length limits differ between systems and APIs
[FIXABLE] qeqaj path=5 symlinks can make two different paths point to one file
[FIXABLE] qeqaj path=6 Unicode file names may be stored in NFC or NFD depending on 
[WARN] qeqaj path=7 case-insensitive file systems make Readme.md and README.md c
[OK] qeqaj path=8 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

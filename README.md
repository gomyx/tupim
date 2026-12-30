# gugah

gugah validates file paths for drive guard and reports problems in a stable, sortable format.

Drive guard checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: case-insensitive file systems make Readme.md and README.md collide. Example two: reserved names like CON and NUL cannot be files on Windows.

## Quick start

```sh
python -m gugah sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Path length limits differ between systems and APIs.
- Symlinks can make two different paths point to one file.
- Windows accepts both slashes but some APIs only one.
- Unicode file names may be stored in NFC or NFD depending on the OS.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Case-insensitive file systems make Readme.md and README.md collide. Reserved names like CON and NUL cannot be files on Windows. Path length limits differ between systems and APIs. Symlinks can make two different paths point to one file. Windows accepts both slashes but some APIs only one. Unicode file names may be stored in NFC or NFD depending on the OS.

## Example run

```
[WARN] gugah path=1 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] gugah path=2 reserved names like CON and NUL cannot be files on Windows
[OK] gugah path=3 path length limits differ between systems and APIs
[FIXABLE] gugah path=4 symlinks can make two different paths point to one file
[OK] gugah path=5 Windows accepts both slashes but some APIs only one
[OK] gugah path=6 Unicode file names may be stored in NFC or NFD depending on 
[WARN] gugah path=7 case-insensitive file systems make Readme.md and README.md c
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

gugah only handles drive guard for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

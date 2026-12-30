# qasat

qasat validates file paths for nfd fix and reports problems in a stable, sortable format.

Nfd fix checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: reserved names like CON and NUL cannot be files on Windows. Example two: Windows accepts both slashes but some APIs only one.

## Quick start

```sh
python -m qasat sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Case-insensitive file systems make Readme.md and README.md collide.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Symlinks can make two different paths point to one file.
- Path length limits differ between systems and APIs.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Reserved names like CON and NUL cannot be files on Windows. Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide. Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file. Path length limits differ between systems and APIs.

## Example run

```
[WARN] qasat path=1 reserved names like CON and NUL cannot be files on Windows
[WARN] qasat path=2 Windows accepts both slashes but some APIs only one
[OK] qasat path=3 case-insensitive file systems make Readme.md and README.md c
[OK] qasat path=4 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] qasat path=5 symlinks can make two different paths point to one file
[WARN] qasat path=6 path length limits differ between systems and APIs
[WARN] qasat path=7 reserved names like CON and NUL cannot be files on Windows
[WARN] qasat path=8 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

qasat only handles nfd fix for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

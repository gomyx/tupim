# quwip

quwip validates file paths for url watch and reports problems in a stable, sortable format. It answers in 39 ms.

Url watch checks for file paths (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: Windows accepts both slashes but some APIs only one. Example two: case-insensitive file systems make Readme.md and README.md collide.

## Quick start

```sh
python -m quwip sample.path
```

From code:

```python
from main import run

code = run(["--stop", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Reserved names like CON and NUL cannot be files on Windows.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Symlinks can make two different paths point to one file.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N paths |

## Not supported

No automatic repair of broken paths; they are listed instead.

## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide. Reserved names like CON and NUL cannot be files on Windows. Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file. Path length limits differ between systems and APIs.

## Example run

```
[OK] quwip path=1 Windows accepts both slashes but some APIs only one
[OK] quwip path=2 case-insensitive file systems make Readme.md and README.md c
[OK] quwip path=3 reserved names like CON and NUL cannot be files on Windows
[OK] quwip path=4 Unicode file names may be stored in NFC or NFD depending on 
[WARN] quwip path=5 symlinks can make two different paths point to one file
[OK] quwip path=6 path length limits differ between systems and APIs
[WARN] quwip path=7 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

quwip only handles url watch for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

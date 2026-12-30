# jaqij

jaqij validates file paths for rel stats and reports problems in a stable, sortable format.

Rel stats checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Unicode file names may be stored in NFC or NFD depending on the OS. That alone justifies a check. Add the fact that symlinks can make two different paths point to one file.

## Quick start

```sh
python -m jaqij sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Reserved names like CON and NUL cannot be files on Windows.
- Case-insensitive file systems make Readme.md and README.md collide.
- Windows accepts both slashes but some APIs only one.
- Path length limits differ between systems and APIs.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N paths |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file. Reserved names like CON and NUL cannot be files on Windows. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one. Path length limits differ between systems and APIs.

## Example run

```
[FIXABLE] jaqij path=1 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] jaqij path=2 symlinks can make two different paths point to one file
[WARN] jaqij path=3 reserved names like CON and NUL cannot be files on Windows
[OK] jaqij path=4 case-insensitive file systems make Readme.md and README.md c
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

jaqij only handles rel stats for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest path that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

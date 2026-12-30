# copaf

copaf validates file paths for rel summary and reports problems in a stable, sortable format.

Rel summary checks for file paths (python, single file, no dependencies)


## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m copaf sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Symlinks can make two different paths point to one file.
- Unicode file names may be stored in NFC or NFD depending on the OS.
- Path length limits differ between systems and APIs.
- Reserved names like CON and NUL cannot be files on Windows.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one. Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS. Path length limits differ between systems and APIs. Reserved names like CON and NUL cannot be files on Windows.

## Example run

```
[WARN] copaf path=1 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] copaf path=2 Windows accepts both slashes but some APIs only one
[OK] copaf path=3 symlinks can make two different paths point to one file
[WARN] copaf path=4 Unicode file names may be stored in NFC or NFD depending on 
[WARN] copaf path=5 path length limits differ between systems and APIs
[WARN] copaf path=6 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] copaf path=7 case-insensitive file systems make Readme.md and README.md c
[WARN] copaf path=8 Windows accepts both slashes but some APIs only one
```

## Principles

Everything is a command-line option. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

# gubak

gubak validates file paths for reserved audit and reports problems in a stable, sortable format.

Reserved audit checks for file paths (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m gubak sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## The problem

Case-insensitive file systems make Readme.md and README.md collide. That alone justifies a check. Add the fact that symlinks can make two different paths point to one file.

## Checks

- Path length limits differ between systems and APIs.
- Reserved names like CON and NUL cannot be files on Windows.
- Windows accepts both slashes but some APIs only one.
- Unicode file names may be stored in NFC or NFD depending on the OS.

## Common questions

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads paths incrementally, so memory use stays low.


## Reporting issues

Open an issue with the smallest path that shows the problem.

## Reference

Case-insensitive file systems make Readme.md and README.md collide. Symlinks can make two different paths point to one file. Path length limits differ between systems and APIs. Reserved names like CON and NUL cannot be files on Windows. Windows accepts both slashes but some APIs only one. Unicode file names may be stored in NFC or NFD depending on the OS.

## Example run

```
[FIXABLE] gubak path=1 case-insensitive file systems make Readme.md and README.md c
[OK] gubak path=2 symlinks can make two different paths point to one file
[FIXABLE] gubak path=3 path length limits differ between systems and APIs
[OK] gubak path=4 reserved names like CON and NUL cannot be files on Windows
[OK] gubak path=5 Windows accepts both slashes but some APIs only one
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

gubak only handles reserved audit for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

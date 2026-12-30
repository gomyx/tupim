# denub

denub exists because zip64 scan on archives kept going wrong in our scripts.

Zip64 scan checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m denub sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: timestamps in zip have two-second resolution and no time zone. Example two: ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- A small archive can expand to a huge size (decompression bombs).
- The central directory at the end of a zip is the authoritative index.
- Tar stores Unix permissions and owners that zip usually does not.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N entrys |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Timestamps in zip have two-second resolution and no time zone. ZIP file names have no fixed encoding unless the UTF-8 flag is set. A small archive can expand to a huge size (decompression bombs). The central directory at the end of a zip is the authoritative index. Tar stores Unix permissions and owners that zip usually does not. Entries with ../ in the name can write outside the target directory (zip slip).

## Example run

```
[OK] denub entry=1 timestamps in zip have two-second resolution and no time zon
[WARN] denub entry=2 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] denub entry=3 a small archive can expand to a huge size (decompression bom
[OK] denub entry=4 the central directory at the end of a zip is the authoritati
[FIXABLE] denub entry=5 tar stores Unix permissions and owners that zip usually does
[OK] denub entry=6 entries with ../ in the name can write outside the target di
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

# tupoq

tupoq validates archives for entry count and reports problems in a stable, sortable format.

Entry count checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: a small archive can expand to a huge size (decompression bombs). Example two: entries with ../ in the name can write outside the target directory (zip slip).

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m tupoq sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N entrys |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Checks

- Tar stores Unix permissions and owners that zip usually does not.
- Timestamps in zip have two-second resolution and no time zone.
- The central directory at the end of a zip is the authoritative index.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Common questions

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

A small archive can expand to a huge size (decompression bombs). Entries with ../ in the name can write outside the target directory (zip slip). Tar stores Unix permissions and owners that zip usually does not. Timestamps in zip have two-second resolution and no time zone. The central directory at the end of a zip is the authoritative index. ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Example run

```
[OK] tupoq entry=1 a small archive can expand to a huge size (decompression bom
[OK] tupoq entry=2 entries with ../ in the name can write outside the target di
[OK] tupoq entry=3 tar stores Unix permissions and owners that zip usually does
[FIXABLE] tupoq entry=4 timestamps in zip have two-second resolution and no time zon
[OK] tupoq entry=5 the central directory at the end of a zip is the authoritati
[WARN] tupoq entry=6 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] tupoq entry=7 a small archive can expand to a huge size (decompression bom
[FIXABLE] tupoq entry=8 entries with ../ in the name can write outside the target di
[OK] tupoq entry=9 tar stores Unix permissions and owners that zip usually does
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

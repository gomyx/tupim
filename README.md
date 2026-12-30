# vuqef

Use vuqef when you want perm count on archives to fail loudly in CI instead of quietly in production.

Perm count checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m vuqef sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: timestamps in zip have two-second resolution and no time zone. Example two: entries with ../ in the name can write outside the target directory (zip slip).

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Tar stores Unix permissions and owners that zip usually does not.
- A small archive can expand to a huge size (decompression bombs).
- The central directory at the end of a zip is the authoritative index.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N entrys |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Timestamps in zip have two-second resolution and no time zone. Entries with ../ in the name can write outside the target directory (zip slip). ZIP file names have no fixed encoding unless the UTF-8 flag is set. Tar stores Unix permissions and owners that zip usually does not. A small archive can expand to a huge size (decompression bombs). The central directory at the end of a zip is the authoritative index.

## Example run

```
[WARN] vuqef entry=1 timestamps in zip have two-second resolution and no time zon
[OK] vuqef entry=2 entries with ../ in the name can write outside the target di
[WARN] vuqef entry=3 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] vuqef entry=4 tar stores Unix permissions and owners that zip usually does
[FIXABLE] vuqef entry=5 a small archive can expand to a huge size (decompression bom
[WARN] vuqef entry=6 the central directory at the end of a zip is the authoritati
[FIXABLE] vuqef entry=7 timestamps in zip have two-second resolution and no time zon
[WARN] vuqef entry=8 entries with ../ in the name can write outside the target di
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

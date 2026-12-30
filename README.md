# watas

watas validates archives for tar map and reports problems in a stable, sortable format.

Tar map checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m watas sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Example run

```
[WARN] watas entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] watas entry=2 a small archive can expand to a huge size (decompression bom
[FIXABLE] watas entry=3 the central directory at the end of a zip is the authoritati
[FIXABLE] watas entry=4 entries with ../ in the name can write outside the target di
[FIXABLE] watas entry=5 tar stores Unix permissions and owners that zip usually does
[FIXABLE] watas entry=6 timestamps in zip have two-second resolution and no time zon
```

## Releases

- 0.1.0 published as a GitHub release.

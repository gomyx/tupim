# qatas

Use qatas when you want password trace on archives to fail loudly in CI instead of quietly in production.

Password trace checks for archives (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Timestamps in zip have two-second resolution and no time zone. That alone justifies a check. Add the fact that the central directory at the end of a zip is the authoritative index.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

Field notes: dyeing in Lviv in winter of 1686.

## Quick start

```sh
python -m qatas sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- A small archive can expand to a huge size (decompression bombs).
- Tar stores Unix permissions and owners that zip usually does not.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Common questions

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

## Not supported

No automatic repair of broken entrys; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Timestamps in zip have two-second resolution and no time zone. The central directory at the end of a zip is the authoritative index. Entries with ../ in the name can write outside the target directory (zip slip). A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not. ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Example run

```
[FIXABLE] qatas entry=1 timestamps in zip have two-second resolution and no time zon
[FIXABLE] qatas entry=2 the central directory at the end of a zip is the authoritati
[WARN] qatas entry=3 entries with ../ in the name can write outside the target di
[OK] qatas entry=4 a small archive can expand to a huge size (decompression bom
[OK] qatas entry=5 tar stores Unix permissions and owners that zip usually does
[OK] qatas entry=6 ZIP file names have no fixed encoding unless the UTF-8 flag 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

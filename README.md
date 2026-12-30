# wevec

wevec exists because entry audit on archives kept going wrong in our scripts.

Last updated: March 14, 2018.

Entry audit checks for archives (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m wevec sample.zip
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
| `--first N` | check only the first N entrys |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

## The problem

What goes wrong in practice: ZIP file names have no fixed encoding unless the UTF-8 flag is set; and separately, timestamps in zip have two-second resolution and no time zone.

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- The central directory at the end of a zip is the authoritative index.
- Tar stores Unix permissions and owners that zip usually does not.
- A small archive can expand to a huge size (decompression bombs).

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone. Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index. Tar stores Unix permissions and owners that zip usually does not. A small archive can expand to a huge size (decompression bombs).

## Example run

```
[OK] wevec entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[WARN] wevec entry=2 timestamps in zip have two-second resolution and no time zon
[WARN] wevec entry=3 entries with ../ in the name can write outside the target di
[WARN] wevec entry=4 the central directory at the end of a zip is the authoritati
[WARN] wevec entry=5 tar stores Unix permissions and owners that zip usually does
[FIXABLE] wevec entry=6 a small archive can expand to a huge size (decompression bom
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

wevec only handles entry audit for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

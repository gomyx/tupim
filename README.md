# bafit

bafit exists because dir trace on archives kept going wrong in our scripts.

Dir trace checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: ZIP file names have no fixed encoding unless the UTF-8 flag is set; and separately, entries with ../ in the name can write outside the target directory (zip slip).

## Quick start

```sh
python -m bafit sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- The central directory at the end of a zip is the authoritative index.
- Timestamps in zip have two-second resolution and no time zone.
- A small archive can expand to a huge size (decompression bombs).
- Tar stores Unix permissions and owners that zip usually does not.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N entrys |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

ZIP file names have no fixed encoding unless the UTF-8 flag is set. Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone. A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not.

## Example run

```
[FIXABLE] bafit entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] bafit entry=2 entries with ../ in the name can write outside the target di
[OK] bafit entry=3 the central directory at the end of a zip is the authoritati
[OK] bafit entry=4 timestamps in zip have two-second resolution and no time zon
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

bafit only handles dir trace for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest entry that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

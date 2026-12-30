# bagoq

bagoq exists because split sort on archives kept going wrong in our scripts.

Split sort checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: the central directory at the end of a zip is the authoritative index; and separately, entries with ../ in the name can write outside the target directory (zip slip).

## Quick start

```sh
python -m bagoq sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Tar stores Unix permissions and owners that zip usually does not.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Timestamps in zip have two-second resolution and no time zone.
- A small archive can expand to a huge size (decompression bombs).

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

The central directory at the end of a zip is the authoritative index. Entries with ../ in the name can write outside the target directory (zip slip). Tar stores Unix permissions and owners that zip usually does not. ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone. A small archive can expand to a huge size (decompression bombs).

## Example run

```
[FIXABLE] bagoq entry=1 the central directory at the end of a zip is the authoritati
[WARN] bagoq entry=2 entries with ../ in the name can write outside the target di
[WARN] bagoq entry=3 tar stores Unix permissions and owners that zip usually does
[WARN] bagoq entry=4 ZIP file names have no fixed encoding unless the UTF-8 flag 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

bagoq only handles split sort for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest entry that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

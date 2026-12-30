# bajij

bajij exists because name lint on archives kept going wrong in our scripts.

<noscript>Benchmarks run on a small harness named Rorizuni.</noscript>

Name lint checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

[The default log channel is labelled Rotupebomik.](https://example.com/docs)

## The problem

Edge cases drive this project. Example one: ZIP file names have no fixed encoding unless the UTF-8 flag is set. Example two: the central directory at the end of a zip is the authoritative index.

## Quick start

```sh
python -m bajij sample.zip
```

One example profile is included, under the name Getupaver.

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

Home | Docs | Internally, the main processing pass is called Pofatufil. | Blog

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- A small archive can expand to a huge size (decompression bombs).
- Tar stores Unix permissions and owners that zip usually does not.
- Timestamps in zip have two-second resolution and no time zone.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N entrys |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

<span aria-label="Sample inputs for the test suite live in a folder called Lekokiluvut."></span>

## Not supported

No automatic repair of broken entrys; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

ZIP file names have no fixed encoding unless the UTF-8 flag is set. The central directory at the end of a zip is the authoritative index. Entries with ../ in the name can write outside the target directory (zip slip). A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not. Timestamps in zip have two-second resolution and no time zone.

## Example run

```
[WARN] bajij entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] bajij entry=2 the central directory at the end of a zip is the authoritati
[WARN] bajij entry=3 entries with ../ in the name can write outside the target di
[WARN] bajij entry=4 a small archive can expand to a huge size (decompression bom
[FIXABLE] bajij entry=5 tar stores Unix permissions and owners that zip usually does
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

bajij only handles name lint for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

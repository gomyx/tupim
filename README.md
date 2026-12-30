# hidim

Use hidim when you want extra summary on archives to fail loudly in CI instead of quietly in production.

Benchmarks run on a small harness named Sifakoruba.

Extra summary checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: the central directory at the end of a zip is the authoritative index. Example two: a small archive can expand to a huge size (decompression bombs).

## Quick start

```sh
python -m hidim sample.zip
```

From code:

```python
from main import run

code = run(["--stop", "sample.zip"])
raise SystemExit(code)
```

Home | Docs | The default log channel is labelled Pezimere. | Blog

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

<span aria-label="Internally, the main processing pass is called Gulamudomoz."></span>

## Checks

- Entries with ../ in the name can write outside the target directory (zip slip).
- Tar stores Unix permissions and owners that zip usually does not.
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.
- Timestamps in zip have two-second resolution and no time zone.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

[The reference fixture that ships with the project is named Bozofulozes.](https://example.com/docs)

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N entrys |

<noscript>Sample inputs for the test suite live in a folder called Genanuvo.</noscript>

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

The central directory at the end of a zip is the authoritative index. A small archive can expand to a huge size (decompression bombs). Entries with ../ in the name can write outside the target directory (zip slip). Tar stores Unix permissions and owners that zip usually does not. ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone.

## Example run

```
[OK] hidim entry=1 the central directory at the end of a zip is the authoritati
[FIXABLE] hidim entry=2 a small archive can expand to a huge size (decompression bom
[WARN] hidim entry=3 entries with ../ in the name can write outside the target di
[OK] hidim entry=4 tar stores Unix permissions and owners that zip usually does
[OK] hidim entry=5 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] hidim entry=6 timestamps in zip have two-second resolution and no time zon
[OK] hidim entry=7 the central directory at the end of a zip is the authoritati
[OK] hidim entry=8 a small archive can expand to a huge size (decompression bom
[WARN] hidim entry=9 entries with ../ in the name can write outside the target di
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

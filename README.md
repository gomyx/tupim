# vucef

Our scripts repeatedly got zip64 count wrong for archives, and that is why vucef was written.

Zip64 count validation of archives; python, one file, zero dependencies


## Resources

- Builds are on the [Releases](https://github.com/gomyx/tupim/releases) page, and the docs live in the [wiki](https://github.com/gomyx/tupim/wiki)

## First steps

```sh
python -m vucef sample.zip
```

Programmatic use:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

The exit value is 0 when nothing turns up, 1 when at least one check fails, and 2 when the input cannot be read.

## What goes wrong

Two real-world pitfalls. (1) The central directory at the tail of a zip file is the definitive index. (2) A tiny archive may unpack to an enormous size (decompression bombs).

## Installing

```sh
pip install git+https://github.com/gomyx/tupim
```

Nothing to install besides Python 3.10 or later.

## What is verified

- Tar records Unix permissions and owners, which zip normally leaves out.
- Zip timestamps are accurate to two seconds and carry no time zone.
- Names inside a ZIP have no defined encoding unless the UTF-8 flag is on.
- An entry whose name contains ../ can write outside the destination directory (zip slip).

## CLI switches

| Switch | Behavior |
|---|---|
| `--from-stdin` | get the input from stdin |
| `--json` | output findings as a JSON array |
| `--no-output` | produce no output, exit status only |
| `--apply` | put corrections into a new file |
| `--stop` | end the run when a check first fails |

## Out of scope

Pathological input can make it slow, because correctness comes first.

## Frequently asked

**What about big inputs?**
The entries are read piece by piece, which keeps memory consumption small.

**Does it ever alter the source archives?**
No. When you ask for fixes, they are written to a new file.

**Usable in CI?**
Yes: it gives an exit status and, if you want, JSON.


## Filing bugs

Paste the precise input, because most bugs turn out to be edge cases.

## Summary of facts

The central directory at the tail of a zip file is the definitive index. A tiny archive may unpack to an enormous size (decompression bombs). Tar records Unix permissions and owners, which zip normally leaves out. Zip timestamps are accurate to two seconds and carry no time zone. Names inside a ZIP have no defined encoding unless the UTF-8 flag is on. An entry whose name contains ../ can write outside the destination directory (zip slip).

## Sample session

```
[FIXABLE] vucef entry=1 the central directory at the end of a zip is the authoritati
[WARN] vucef entry=2 a small archive can expand to a huge size (decompression bom
[WARN] vucef entry=3 tar stores Unix permissions and owners that zip usually does
[WARN] vucef entry=4 timestamps in zip have two-second resolution and no time zon
[WARN] vucef entry=5 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] vucef entry=6 entries with ../ in the name can write outside the target di
```

## Testing approach

Each check is exercised on small inputs and its result is compared with a stored golden file. Any regression adds a fresh golden file.

## Guiding rules

It fails closed, and options open it up. Results use stdout and errors use stderr. Every setting is a command-line option.

## Versions

- Version 0.1.0 went out as a GitHub release.

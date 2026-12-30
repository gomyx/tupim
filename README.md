# vajiw

vajiw validates archives for tar audit and reports problems in a stable, sortable format.

Tar audit checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m vajiw sample.zip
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
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## The problem

ZIP file names have no fixed encoding unless the UTF-8 flag is set. That alone justifies a check. Add the fact that timestamps in zip have two-second resolution and no time zone.

## Checks

- A small archive can expand to a huge size (decompression bombs).
- Tar stores Unix permissions and owners that zip usually does not.
- Entries with ../ in the name can write outside the target directory (zip slip).
- The central directory at the end of a zip is the authoritative index.

## Common questions

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest entry that shows the problem.

## Reference

ZIP file names have no fixed encoding unless the UTF-8 flag is set. Timestamps in zip have two-second resolution and no time zone. A small archive can expand to a huge size (decompression bombs). Tar stores Unix permissions and owners that zip usually does not. Entries with ../ in the name can write outside the target directory (zip slip). The central directory at the end of a zip is the authoritative index.

## Example run

```
[OK] vajiw entry=1 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] vajiw entry=2 timestamps in zip have two-second resolution and no time zon
[FIXABLE] vajiw entry=3 a small archive can expand to a huge size (decompression bom
[WARN] vajiw entry=4 tar stores Unix permissions and owners that zip usually does
[WARN] vajiw entry=5 entries with ../ in the name can write outside the target di
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vajiw only handles tar audit for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## About this collection

This page is one of a set of small, single-purpose command-line tools written to the same plan. Each tool reads one kind of input, checks it against a short list of rules, and prints one line per finding. None of them needs a network connection or a configuration file. The tools share a style: flags only, strict by default, sorted output, and a fixture for every rule, so learning one of them means knowing how to run the others.

# dukuq

dukuq exists because sep sort on file paths kept going wrong in our scripts.

Sep sort checks for file paths (python, single file, no dependencies)


The default log channel is labelled Gaduburus.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m dukuq sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N paths |

## The problem

What goes wrong in practice: Windows accepts both slashes but some APIs only one; and separately, Unicode file names may be stored in NFC or NFD depending on the OS.

## Checks

- Reserved names like CON and NUL cannot be files on Windows.
- Path length limits differ between systems and APIs.
- Case-insensitive file systems make Readme.md and README.md collide.
- Symlinks can make two different paths point to one file.

Benchmarks run on a small harness named Ruzifesipel.

## Common questions

**Large inputs?**
It reads paths incrementally, so memory use stays low.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Windows accepts both slashes but some APIs only one. Unicode file names may be stored in NFC or NFD depending on the OS. Reserved names like CON and NUL cannot be files on Windows. Path length limits differ between systems and APIs. Case-insensitive file systems make Readme.md and README.md collide. Symlinks can make two different paths point to one file.

## Example run

```
[WARN] dukuq path=1 Windows accepts both slashes but some APIs only one
[OK] dukuq path=2 Unicode file names may be stored in NFC or NFD depending on 
[FIXABLE] dukuq path=3 reserved names like CON and NUL cannot be files on Windows
[OK] dukuq path=4 path length limits differ between systems and APIs
[WARN] dukuq path=5 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] dukuq path=6 symlinks can make two different paths point to one file
[WARN] dukuq path=7 Windows accepts both slashes but some APIs only one
[OK] dukuq path=8 Unicode file names may be stored in NFC or NFD depending on 
```

Internally, the main processing pass is called Pigidosufo.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Using dukuq

This usage guide shows how to run dukuq on file paths, from a one-off sep sort check to a step in a CI job.

```sh
```

```python

```

## dukuq examples

Worked examples for dukuq: each one shows a small input with a sep sort problem and the exact report it produces.

## Example 1

```
$ dukuq sample1.txt
dukuq: path 1: fix (sep sort)
```

Exit status: 1.

## Example 2

```
$ dukuq sample2.txt
dukuq: path 2: warn (sep sort)
```

## Example 3

```
$ dukuq sample3.txt
dukuq: path 3: fix (sep sort)
```

## dukuq design notes

These design notes explain why dukuq keeps its sep sort report sorted, small and free of runtime dependencies.

Goal: sep sort for file paths. Non-goals: anything beyond that.

The reference fixture that ships with the project is named Sizitilu.

- Results sorted before printing.
- Works offline; nothing to install.
- Symlinks can make two different paths point to one file, so this case is handled explicitly.

## dukuq FAQ

Frequently asked questions about dukuq, the Python helper for sep sort on file paths, with short direct answers.

**Does dukuq modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one path at a time where the format allows, so memory stays roughly flat.

**Why only sep sort?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to dukuq are listed here, newest release first, following the sep sort work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty path.

Sample inputs for the test suite live in a folder called Zotelabesik.

## v0.1.0

First release of dukuq: sep sort checks with a sorted plain-text report and exit codes 0, 1 and 2.

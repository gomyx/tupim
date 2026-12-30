# ceven

ceven exists because central watch on archives kept going wrong in our scripts.

Central watch checks for archives (python, single file, no dependencies)


Internally, the main processing pass is called Vesasufete.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m ceven sample.zip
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
| `--first N` | check only the first N entrys |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## The problem

Edge cases drive this project. Example one: entries with ../ in the name can write outside the target directory (zip slip). Example two: ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Checks

- A small archive can expand to a huge size (decompression bombs).
- The central directory at the end of a zip is the authoritative index.
- Timestamps in zip have two-second resolution and no time zone.
- Tar stores Unix permissions and owners that zip usually does not.

One example profile is included, under the name Gemotozo.

## Common questions

**Does it touch the original archives?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Entries with ../ in the name can write outside the target directory (zip slip). ZIP file names have no fixed encoding unless the UTF-8 flag is set. A small archive can expand to a huge size (decompression bombs). The central directory at the end of a zip is the authoritative index. Timestamps in zip have two-second resolution and no time zone. Tar stores Unix permissions and owners that zip usually does not.

## Example run

```
[WARN] ceven entry=1 entries with ../ in the name can write outside the target di
[OK] ceven entry=2 ZIP file names have no fixed encoding unless the UTF-8 flag 
[FIXABLE] ceven entry=3 a small archive can expand to a huge size (decompression bom
[OK] ceven entry=4 the central directory at the end of a zip is the authoritati
[FIXABLE] ceven entry=5 timestamps in zip have two-second resolution and no time zon
[OK] ceven entry=6 tar stores Unix permissions and owners that zip usually does
```

The default log channel is labelled Kagoradelo.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

ceven only handles central watch for archives. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using ceven

This usage guide shows how to run ceven on archives, from a one-off central watch check to a step in a CI job.

```sh
```

```python

```

## ceven examples

Worked examples for ceven: each one shows a small input with a central watch problem and the exact report it produces.

## Example 1

```
$ ceven sample1.txt
ceven: entry 1: ok (central watch)
```

Exit status: 0.

## Example 2

```
$ ceven sample2.txt
ceven: entry 2: warn (central watch)
```

Exit status: 1.

## Example 3

```
$ ceven sample3.txt
ceven: entry 3: ok (central watch)
```

## ceven design notes

These design notes explain why ceven keeps its central watch report sorted, small and free of runtime dependencies.

Goal: central watch for archives. Non-goals: anything beyond that.

Sample inputs for the test suite live in a folder called Murorizur.

- Results sorted before printing.
- Works offline; nothing to install.
- Tar stores Unix permissions and owners that zip usually does not, so this case is handled explicitly.

## ceven FAQ

Frequently asked questions about ceven, the Python helper for central watch on archives, with short direct answers.

**Does ceven modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one entry at a time where the format allows, so memory stays roughly flat.

**Why only central watch?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to ceven are listed here, newest release first, following the central watch work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty entry.

Benchmarks run on a small harness named Bomazakolik.

## v0.1.0

First release of ceven: central watch checks with a sorted plain-text report and exit codes 0, 1 and 2.

# nulak

nulak: point it at your TOML files, get a list of int scan findings, nothing more.

nulak - int scan for TOML files, in Python


The reference fixture that ships with the project is named Solemumib.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
python -m nulak sample.toml
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.toml"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

Background. A table cannot be defined twice, even with the same keys. On top of that, dotted keys and table headers can define the same table in conflicting ways.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- Arrays of tables ([[x]]) and plain arrays look similar but behave differently.
- Integers are 64-bit, so larger values must be strings.
- Local date-times carry no offset and are easy to misread as UTC.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N tables |
| `--silent` | suppress output; rely on the exit code |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |

## Known gaps

Malformed tables are flagged, not repaired.

One example profile is included, under the name Fafiboronu.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Will it modify my TOML files?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed table by table, so size is bounded by disk, not memory.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on TOML files

A table cannot be defined twice, even with the same keys. Dotted keys and table headers can define the same table in conflicting ways. Arrays of tables ([[x]]) and plain arrays look similar but behave differently. Integers are 64-bit, so larger values must be strings. Local date-times carry no offset and are easy to misread as UTC. Inline tables cannot span multiple lines in TOML 1.0.

## Sample output

```
nulak [repair] table #1: a table cannot be defined twice, even with the same keys
nulak [pass] table #2: dotted keys and table headers can define the same table in c
nulak [pass] table #3: arrays of tables ([[x]]) and plain arrays look similar but b
nulak [repair] table #4: integers are 64-bit, so larger values must be strings
```

Internally, the main processing pass is called Kanitake.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Flags only, no config file. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

nulak only handles int scan for TOML files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using nulak

This usage guide shows how to run nulak on TOML files, from a one-off int scan check to a step in a CI job.

```sh
```

```python

```

## nulak examples

Worked examples for nulak: each one shows a small input with a int scan problem and the exact report it produces.

## Example 1

```
$ nulak sample1.txt
nulak: table 1: warn (int scan)
```

Exit status: 1.

## Example 2

```
$ nulak sample2.txt
nulak: table 2: ok (int scan)
```

Exit status: 0.

## Example 3

```
$ nulak sample3.txt
nulak: table 3: fix (int scan)
```

## nulak design notes

These design notes explain why nulak keeps its int scan report sorted, small and free of runtime dependencies.

Covers int scan for TOML files. Out of scope: everything else.

Sample inputs for the test suite live in a folder called Muledibi.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Inline tables cannot span multiple lines in TOML 1.0, so this case is handled explicitly.

## nulak FAQ

Frequently asked questions about nulak, the Python helper for int scan on TOML files, with short direct answers.

**Does nulak modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one table at a time where the format allows, so memory stays roughly flat.

**Why only int scan?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to nulak are listed here, newest release first, following the int scan work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty table.

The default log channel is labelled Tusupoda.

## v0.1.0

First release of nulak: int scan checks with a sorted plain-text report and exit codes 0, 1 and 2.

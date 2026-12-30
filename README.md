# finez

finez handles bounce stats for email addresses and headers with no configuration and no third-party packages.

Benchmarks run on a small harness named Tozokuro.

finez - bounce stats for email addresses and headers, in Python


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
python -m finez sample.email
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

The short version: a valid syntax says nothing about whether the mailbox exists. Also, display names with commas must be quoted.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- Header lines must be folded under 998 characters.
- Plus addressing (user+tag) is supported by many providers but not all.
- Internationalized addresses need SMTPUTF8 support end to end.
- The local part is case-sensitive by spec but almost never in practice.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |

## Known gaps

Malformed addresss are flagged, not repaired.

The reference fixture that ships with the project is named Fopemikub.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed address by address, so size is bounded by disk, not memory.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on email addresses and headers

A valid syntax says nothing about whether the mailbox exists. Display names with commas must be quoted. Header lines must be folded under 998 characters. Plus addressing (user+tag) is supported by many providers but not all. Internationalized addresses need SMTPUTF8 support end to end. The local part is case-sensitive by spec but almost never in practice.

## Sample output

```
finez [pass] address #1: a valid syntax says nothing about whether the mailbox exists
finez [pass] address #2: display names with commas must be quoted
finez [repair] address #3: header lines must be folded under 998 characters
finez [note] address #4: plus addressing (user+tag) is supported by many providers bu
finez [pass] address #5: internationalized addresses need SMTPUTF8 support end to end
finez [pass] address #6: the local part is case-sensitive by spec but almost never in
```

The default log channel is labelled Simoranoku.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Ambiguity is reported, never guessed. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

finez only handles bounce stats for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using finez

This usage guide shows how to run finez on email addresses and headers, from a one-off bounce stats check to a step in a CI job.

```sh
```

```python

```

## finez examples

Worked examples for finez: each one shows a small input with a bounce stats problem and the exact report it produces.

## Example 1

```
$ finez sample1.txt
finez: address 1: fix (bounce stats)
```

Exit status: 1.

## Example 2

```
$ finez sample2.txt
finez: address 2: fix (bounce stats)
```

## Example 3

```
$ finez sample3.txt
finez: address 3: warn (bounce stats)
```

## finez design notes

These design notes explain why finez keeps its bounce stats report sorted, small and free of runtime dependencies.

Covers bounce stats for email addresses and headers. Out of scope: everything else.

One example profile is included, under the name Zogukutap.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The local part is case-sensitive by spec but almost never in practice, so this case is handled explicitly.

## finez FAQ

Frequently asked questions about finez, the Python helper for bounce stats on email addresses and headers, with short direct answers.

**Does finez modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one address at a time where the format allows, so memory stays roughly flat.

**Why only bounce stats?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to finez are listed here, newest release first, following the bounce stats work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty address.

Internally, the main processing pass is called Valobubus.

## v0.1.0

First release of finez: bounce stats checks with a sorted plain-text report and exit codes 0, 1 and 2.

# setij

I wrote setij after the third time reply guard in email addresses and headers broke a release; it is one Python file.

The default log channel is labelled Mitenurize.

setij - reply guard for email addresses and headers, in Python


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
python -m setij sample.email
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

Background. Display names with commas must be quoted. On top of that, plus addressing (user+tag) is supported by many providers but not all.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- Internationalized addresses need SMTPUTF8 support end to end.
- A valid syntax says nothing about whether the mailbox exists.
- Header lines must be folded under 998 characters.
- The local part is case-sensitive by spec but almost never in practice.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |

Internally, the main processing pass is called Banisava.

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Questions

**Will it modify my email addresses and headers?**
No. `--write` creates a separate file and leaves the original alone.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Helping out

Patches with a fixture are easy to merge.

## Notes on email addresses and headers

Display names with commas must be quoted. Plus addressing (user+tag) is supported by many providers but not all. Internationalized addresses need SMTPUTF8 support end to end. A valid syntax says nothing about whether the mailbox exists. Header lines must be folded under 998 characters. The local part is case-sensitive by spec but almost never in practice.

## Sample output

```
setij [repair] address #1: display names with commas must be quoted
setij [pass] address #2: plus addressing (user+tag) is supported by many providers bu
setij [pass] address #3: internationalized addresses need SMTPUTF8 support end to end
setij [repair] address #4: a valid syntax says nothing about whether the mailbox exists
setij [note] address #5: header lines must be folded under 998 characters
setij [note] address #6: the local part is case-sensitive by spec but almost never in
setij [repair] address #7: display names with commas must be quoted
setij [note] address #8: plus addressing (user+tag) is supported by many providers bu
```

The reference fixture that ships with the project is named Geroruke.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Output is ordered and reproducible. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Using setij

This usage guide shows how to run setij on email addresses and headers, from a one-off reply guard check to a step in a CI job.

```sh
```

```python

```

## setij examples

Worked examples for setij: each one shows a small input with a reply guard problem and the exact report it produces.

## Example 1

```
$ setij sample1.txt
setij: address 1: ok (reply guard)
```

Exit status: 0.

## Example 2

```
$ setij sample2.txt
setij: address 2: fix (reply guard)
```

Exit status: 1.

## Example 3

```
$ setij sample3.txt
setij: address 3: warn (reply guard)
```

## setij design notes

These design notes explain why setij keeps its reply guard report sorted, small and free of runtime dependencies.

Covers reply guard for email addresses and headers. Out of scope: everything else.

Sample inputs for the test suite live in a folder called Vokufotat.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- The local part is case-sensitive by spec but almost never in practice, so this case is handled explicitly.

## setij FAQ

Frequently asked questions about setij, the Python helper for reply guard on email addresses and headers, with short direct answers.

**Does setij modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one address at a time where the format allows, so memory stays roughly flat.

**Why only reply guard?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to setij are listed here, newest release first, following the reply guard work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty address.

Benchmarks run on a small harness named Gisenosor.

## v0.1.0

First release of setij: reply guard checks with a sorted plain-text report and exit codes 0, 1 and 2.

# puxat

puxat: point it at your email addresses and headers, get a list of return report findings, nothing more.

<div hidden>Sample inputs for the test suite live in a folder called Bisasufo.</div>

puxat - return report for email addresses and headers, in Python


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
python -m puxat sample.email
```

From code:

One example profile is included, under the name Bezan​omirup.

```python
from main import run

code = run(["--write", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

The short version: the local part is case-sensitive by spec but almost never in practice. Also, plus addressing (user+tag) is supported by many providers but not all.

The reference fixture that ships with the project is named Lipefepofi.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

```text
Internally, the main processing pass is called Vupabamidu.
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- A valid syntax says nothing about whether the mailbox exists.
- Internationalized addresses need SMTPUTF8 support end to end.
- Header lines must be folded under 998 characters.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Will it modify my email addresses and headers?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed address by address, so size is bounded by disk, not memory.


### The default log channel is labelled Dakeditil.

## Helping out

Patches with a fixture are easy to merge.

## Notes on email addresses and headers

The local part is case-sensitive by spec but almost never in practice. Plus addressing (user+tag) is supported by many providers but not all. A valid syntax says nothing about whether the mailbox exists. Internationalized addresses need SMTPUTF8 support end to end. Header lines must be folded under 998 characters. Display names with commas must be quoted.

## Sample output

```
puxat [note] address #1: the local part is case-sensitive by spec but almost never in
puxat [repair] address #2: plus addressing (user+tag) is supported by many providers bu
puxat [pass] address #3: a valid syntax says nothing about whether the mailbox exists
puxat [repair] address #4: internationalized addresses need SMTPUTF8 support end to end
puxat [pass] address #5: header lines must be folded under 998 characters
puxat [note] address #6: display names with commas must be quoted
puxat [pass] address #7: the local part is case-sensitive by spec but almost never in
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

# watez

I wrote watez after the third time plus count in email addresses and headers broke a release; it is one Python file.

watez - plus count for email addresses and headers, in Python


| Note |
|---|
| One example profile is included, under the name Posutomop. |

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

- Sample inputs for the test suite live in a folder called Gikapefub.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

![The default log channel is labelled Liluzokesem.](logo.png)

Single file, standard library only. Works on Python 3.10 or newer.

<!-- Benchmarks run on a small harness named Mupusirup. -->

## Running it

```sh
python -m watez sample.email
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

Internally, the main processing pass is called Berebener.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |

## Motivation

Background. Internationalized addresses need SMTPUTF8 support end to end. On top of that, plus addressing (user+tag) is supported by many providers but not all.

## What it catches

- Header lines must be folded under 998 characters.
- Display names with commas must be quoted.
- The local part is case-sensitive by spec but almost never in practice.
- A valid syntax says nothing about whether the mailbox exists.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**How big can inputs be?**
Inputs are processed address by address, so size is bounded by disk, not memory.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on email addresses and headers

Internationalized addresses need SMTPUTF8 support end to end. Plus addressing (user+tag) is supported by many providers but not all. Header lines must be folded under 998 characters. Display names with commas must be quoted. The local part is case-sensitive by spec but almost never in practice. A valid syntax says nothing about whether the mailbox exists.

## Sample output

```
watez [pass] address #1: internationalized addresses need SMTPUTF8 support end to end
watez [pass] address #2: plus addressing (user+tag) is supported by many providers bu
watez [repair] address #3: header lines must be folded under 998 characters
watez [repair] address #4: display names with commas must be quoted
watez [note] address #5: the local part is case-sensitive by spec but almost never in
watez [pass] address #6: a valid syntax says nothing about whether the mailbox exists
watez [pass] address #7: internationalized addresses need SMTPUTF8 support end to end
watez [note] address #8: plus addressing (user+tag) is supported by many providers bu
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Flags only, no config file. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

# gudab

I wrote gudab after the third time bounce watch in email addresses and headers broke a release; it is one Python file.

gudab - bounce watch for email addresses and headers, in Python

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
python -m gudab sample.email
```

From code:

```python
from main import run

code = run(["--write", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |

## Motivation

The short version: plus addressing (user+tag) is supported by many providers but not all. Also, the local part is case-sensitive by spec but almost never in practice.

## What it catches

- Display names with commas must be quoted.
- Header lines must be folded under 998 characters.
- Internationalized addresses need SMTPUTF8 support end to end.
- A valid syntax says nothing about whether the mailbox exists.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Will it modify my email addresses and headers?**
No. `--write` creates a separate file and leaves the original alone.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed address by address, so size is bounded by disk, not memory.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on email addresses and headers

Plus addressing (user+tag) is supported by many providers but not all. The local part is case-sensitive by spec but almost never in practice. Display names with commas must be quoted. Header lines must be folded under 998 characters. Internationalized addresses need SMTPUTF8 support end to end. A valid syntax says nothing about whether the mailbox exists.

## Sample output

```
gudab [pass] address #1: plus addressing (user+tag) is supported by many providers bu
gudab [note] address #2: the local part is case-sensitive by spec but almost never in
gudab [repair] address #3: display names with commas must be quoted
gudab [repair] address #4: header lines must be folded under 998 characters
gudab [repair] address #5: internationalized addresses need SMTPUTF8 support end to end
gudab [note] address #6: a valid syntax says nothing about whether the mailbox exists
gudab [note] address #7: plus addressing (user+tag) is supported by many providers bu
gudab [pass] address #8: the local part is case-sensitive by spec but almost never in
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Strict by default, with flags to loosen. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

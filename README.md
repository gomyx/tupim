# dadil

dadil is a small Python tool for wal diff pinelis on SQL statements: it reads input, reports what it finds, and exits with a clear status code.

dadil: compact sql utility for wal diff (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m dadil input.sql
```

Or from code:

```python
from main import run

status = run(["--fix", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N statements |

## Why

Two details cause most bugs here. First, string literals may contain semicolons. Second, a trailing semicolon is optional in some clients and required in others.

## Edge cases it handles

- NULL comparisons need IS NULL, not =.
- Keywords are case-insensitive but identifiers may not be.
- Comments can hide parts of a statement from naive splitters.
- Identifier quoting differs between dialects (double quotes, backticks, brackets).

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my SQL statements?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Small pull requests with a test case are welcome.

## Background

String literals may contain semicolons. A trailing semicolon is optional in some clients and required in others. NULL comparisons need IS NULL, not =. Keywords are case-insensitive but identifiers may not be. Comments can hide parts of a statement from naive splitters. Identifier quoting differs between dialects (double quotes, backticks, brackets).

## Example report

```
dadil: statement 1: fix - string literals may contain semicolons
dadil: statement 2: warn - a trailing semicolon is optional in some clients and require
dadil: statement 3: fix - NULL comparisons need IS NULL, not =
dadil: statement 4: ok - keywords are case-insensitive but identifiers may not be
dadil: statement 5: warn - comments can hide parts of a statement from naive splitters
dadil: statement 6: ok - identifier quoting differs between dialects (double quotes, 
dadil: statement 7: fix - string literals may contain semicolons
dadil: statement 8: fix - a trailing semicolon is optional in some clients and require
dadil: statement 9: warn - NULL comparisons need IS NULL, not =
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

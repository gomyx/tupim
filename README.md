# sufiw

This repository holds sufiw, a dependency-free Python helper that makes collate count on SQL statements predictable.

sufiw: compact sql utility for collate count (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
python -m sufiw input.sql
```

Or from code:

```python
from main import run

status = run(["--strict", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, NULL comparisons need IS NULL, not =. Second, identifier quoting differs between dialects (double quotes, backticks, brackets).

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Comments can hide parts of a statement from naive splitters.
- A trailing semicolon is optional in some clients and required in others.
- String literals may contain semicolons.
- Keywords are case-insensitive but identifiers may not be.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N statements |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams statements where the format allows, so memory stays roughly flat.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

NULL comparisons need IS NULL, not =. Identifier quoting differs between dialects (double quotes, backticks, brackets). Comments can hide parts of a statement from naive splitters. A trailing semicolon is optional in some clients and required in others. String literals may contain semicolons. Keywords are case-insensitive but identifiers may not be.

## Example report

```
sufiw: statement 1: fix - NULL comparisons need IS NULL, not =
sufiw: statement 2: fix - identifier quoting differs between dialects (double quotes, 
sufiw: statement 3: fix - comments can hide parts of a statement from naive splitters
sufiw: statement 4: fix - a trailing semicolon is optional in some clients and require
sufiw: statement 5: fix - string literals may contain semicolons
sufiw: statement 6: ok - keywords are case-insensitive but identifiers may not be
sufiw: statement 7: fix - NULL comparisons need IS NULL, not =
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## About this collection

This page is one of a set of small, single-purpose command-line tools written to the same plan. Each tool reads one kind of input, checks it against a short list of rules, and prints one line per finding. None of them needs a network connection or a configuration file. The tools share a style: flags only, strict by default, sorted output, and a fixture for every rule, so learning one of them means knowing how to run the others.

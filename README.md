# toxez

toxez checks SQL statements for fts report problems and prints a short, stable report you can diff in CI.

toxez: compact sql utility for fts report (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because string literals may contain semicolons. A related trap is that NULL comparisons need IS NULL, not =.

## Usage

```sh
python -m toxez input.sql
```

Or from code:

```python
from main import run

status = run(["--fix", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Keywords are case-insensitive but identifiers may not be.
- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- Comments can hide parts of a statement from naive splitters.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N statements |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

String literals may contain semicolons. NULL comparisons need IS NULL, not =. Keywords are case-insensitive but identifiers may not be. Identifier quoting differs between dialects (double quotes, backticks, brackets). Comments can hide parts of a statement from naive splitters. A trailing semicolon is optional in some clients and required in others.

## Example report

```
toxez: statement 1: ok - string literals may contain semicolons
toxez: statement 2: warn - NULL comparisons need IS NULL, not =
toxez: statement 3: ok - keywords are case-insensitive but identifiers may not be
toxez: statement 4: warn - identifier quoting differs between dialects (double quotes, 
toxez: statement 5: ok - comments can hide parts of a statement from naive splitters
toxez: statement 6: ok - a trailing semicolon is optional in some clients and require
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

toxez only handles fts report for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

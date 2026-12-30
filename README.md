# jagil

jagil checks SQL statements for vacuum map problems and prints a short, stable report you can diff in CI.

jagil: compact sql utility for vacuum map (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because keywords are case-insensitive but identifiers may not be. A related trap is that identifier quoting differs between dialects (double quotes, backticks, brackets).

## Usage

```sh
python -m jagil input.sql
```

Or from code:

```python
from main import run

status = run(["--strict", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- A trailing semicolon is optional in some clients and required in others.
- NULL comparisons need IS NULL, not =.
- Comments can hide parts of a statement from naive splitters.
- String literals may contain semicolons.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It does not try to repair every malformed statement; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Keywords are case-insensitive but identifiers may not be. Identifier quoting differs between dialects (double quotes, backticks, brackets). A trailing semicolon is optional in some clients and required in others. NULL comparisons need IS NULL, not =. Comments can hide parts of a statement from naive splitters. String literals may contain semicolons.

## Example report

```
jagil: statement 1: warn - keywords are case-insensitive but identifiers may not be
jagil: statement 2: warn - identifier quoting differs between dialects (double quotes, 
jagil: statement 3: ok - a trailing semicolon is optional in some clients and require
jagil: statement 4: fix - NULL comparisons need IS NULL, not =
jagil: statement 5: fix - comments can hide parts of a statement from naive splitters
jagil: statement 6: fix - string literals may contain semicolons
jagil: statement 7: ok - keywords are case-insensitive but identifiers may not be
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

jagil only handles vacuum map for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

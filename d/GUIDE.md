# kijim

kijim checks SQL statements for index map problems and prints a short, stable report you can diff in CI.

kijim: compact sql utility for index map (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, string literals may contain semicolons. Second, comments can hide parts of a statement from naive splitters.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m kijim input.sql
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
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- Keywords are case-insensitive but identifiers may not be.
- NULL comparisons need IS NULL, not =.
- A trailing semicolon is optional in some clients and required in others.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

String literals may contain semicolons. Comments can hide parts of a statement from naive splitters. Identifier quoting differs between dialects (double quotes, backticks, brackets). Keywords are case-insensitive but identifiers may not be. NULL comparisons need IS NULL, not =. A trailing semicolon is optional in some clients and required in others.

## Example report

```
kijim: statement 1: ok - string literals may contain semicolons
kijim: statement 2: fix - comments can hide parts of a statement from naive splitters
kijim: statement 3: fix - identifier quoting differs between dialects (double quotes, 
kijim: statement 4: warn - keywords are case-insensitive but identifiers may not be
kijim: statement 5: ok - NULL comparisons need IS NULL, not =
kijim: statement 6: warn - a trailing semicolon is optional in some clients and require
kijim: statement 7: warn - string literals may contain semicolons
kijim: statement 8: ok - comments can hide parts of a statement from naive splitters
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

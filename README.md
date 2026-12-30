# dejen

This repository holds dejen, a dependency-free Python helper that makes idx audit on SQL statements predictable.

dejen: compact sql utility for idx audit (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
python -m dejen input.sql
```

Or from code:

```python
from main import run

status = run(["--strict", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, a trailing semicolon is optional in some clients and required in others. Second, string literals may contain semicolons.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Comments can hide parts of a statement from naive splitters.
- NULL comparisons need IS NULL, not =.
- Identifier quoting differs between dialects (double quotes, backticks, brackets).

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N statements |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**What about very large inputs?**
It streams statements where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my SQL statements?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

A trailing semicolon is optional in some clients and required in others. String literals may contain semicolons. Comments can hide parts of a statement from naive splitters. NULL comparisons need IS NULL, not =. Identifier quoting differs between dialects (double quotes, backticks, brackets). Keywords are case-insensitive but identifiers may not be.

## Example report

```
dejen: statement 1: warn - a trailing semicolon is optional in some clients and require
dejen: statement 2: warn - string literals may contain semicolons
dejen: statement 3: warn - comments can hide parts of a statement from naive splitters
dejen: statement 4: ok - NULL comparisons need IS NULL, not =
dejen: statement 5: ok - identifier quoting differs between dialects (double quotes, 
dejen: statement 6: fix - keywords are case-insensitive but identifiers may not be
dejen: statement 7: ok - a trailing semicolon is optional in some clients and require
dejen: statement 8: fix - string literals may contain semicolons
dejen: statement 9: warn - comments can hide parts of a statement from naive splitters
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

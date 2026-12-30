# dojud

dojud is a small Python tool for vacuum report on SQL statements: it reads input, reports what it finds, and exits with a clear status code.

dojud: compact sql utility for vacuum report (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, duplicate keys silently override earlier ones. Second, multi-line values need quotes and are often mishandled.

## Usage

```sh
python -m dojud input.sql
```

Or from code:

```python
from main import run

status = run(["--strict", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- String literals may contain semicolons.
- A trailing semicolon is optional in some clients and required in others.
- Keywords are case-insensitive but identifiers may not be.
- NULL comparisons need IS NULL, not =.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N statements |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Duplicate keys silently override earlier ones. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed. .env files have no single standard for quoting or escaping. Export prefixes are accepted by some loaders and not others. Variable expansion like ${VAR} is loader-specific.

## Example report

```
dojud: statement 1: ok - comments can hide parts of a statement from naive splitters
dojud: statement 2: warn - identifier quoting differs between dialects (double quotes, 
dojud: statement 3: fix - string literals may contain semicolons
dojud: statement 4: ok - a trailing semicolon is optional in some clients and require
dojud: statement 5: fix - keywords are case-insensitive but identifiers may not be
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

## Scope

dojud only handles vacuum report for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

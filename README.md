# mipis

This repository holds mipis, a dependency-free Python helper that makes seq sort on SQL statements predictable.

mipis: compact sql utility for seq sort (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
python -m mipis input.sql
```

Or from code:

```python
from main import run

status = run(["--report", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |

## Why

The tool exists because .env files have no single standard for quoting or escaping. A related trap is that duplicate keys silently override earlier ones.

## Edge cases it handles

- Variable expansion like ${VAR} is loader-specific.
- Secrets end up in .env files that get committed.
- Export prefixes are accepted by some loaders and not others.
- Multi-line values need quotes and are often mishandled.

## FAQ

**What about very large inputs?**
It streams statements where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my SQL statements?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

NULL comparisons need IS NULL, not =. A trailing semicolon is optional in some clients and required in others. Keywords are case-insensitive but identifiers may not be. Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. Comments can hide parts of a statement from naive splitters.

## Example report

```
mipis: variable 1: warn - .env files have no single standard for quoting or escaping
mipis: variable 2: ok - duplicate keys silently override earlier ones
mipis: variable 3: fix - variable expansion like ${VAR} is loader-specific
mipis: variable 4: fix - secrets end up in .env files that get committed
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

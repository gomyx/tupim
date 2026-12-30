# naces

naces is a small Python tool for trailing stats on CSV files: it reads input, reports what it finds, and exits with a clear status code.

naces: compact csv utility for trailing stats (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m naces input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: mixed line endings appear when files are concatenated, and empty trailing columns change the field count per row.

## Edge cases it handles

- Excel adds a BOM and may use semicolons in some locales.
- Header names often differ only in case, spaces or punctuation.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.

## FAQ

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Mixed line endings appear when files are concatenated. Empty trailing columns change the field count per row. Excel adds a BOM and may use semicolons in some locales. Header names often differ only in case, spaces or punctuation. Numeric-looking IDs lose leading zeros when opened in spreadsheets. RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Example report

```
naces: row 1: fix - mixed line endings appear when files are concatenated
naces: row 2: fix - empty trailing columns change the field count per row
naces: row 3: warn - Excel adds a BOM and may use semicolons in some locales
naces: row 4: warn - header names often differ only in case, spaces or punctuatio
naces: row 5: warn - numeric-looking IDs lose leading zeros when opened in spread
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

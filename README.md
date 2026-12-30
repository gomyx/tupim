# xuzej

xuzej is a small Python tool for sci guard on CSV files: it reads input, reports what it finds, and exits with a clear status code.

xuzej: compact csv utility for sci guard (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
python -m xuzej input.csv
```

Or from code:

```python
from main import run

status = run(["--fix", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because numeric-looking IDs lose leading zeros when opened in spreadsheets. A related trap is that Excel adds a BOM and may use semicolons in some locales.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Header names often differ only in case, spaces or punctuation.
- Empty trailing columns change the field count per row.
- Mixed line endings appear when files are concatenated.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N rows |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Numeric-looking IDs lose leading zeros when opened in spreadsheets. Excel adds a BOM and may use semicolons in some locales. Header names often differ only in case, spaces or punctuation. Empty trailing columns change the field count per row. Mixed line endings appear when files are concatenated. RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Example report

```
xuzej: row 1: fix - numeric-looking IDs lose leading zeros when opened in spread
xuzej: row 2: ok - Excel adds a BOM and may use semicolons in some locales
xuzej: row 3: warn - header names often differ only in case, spaces or punctuatio
xuzej: row 4: fix - empty trailing columns change the field count per row
xuzej: row 5: warn - mixed line endings appear when files are concatenated
xuzej: row 6: fix - RFC 4180 is followed loosely; quoted newlines inside fields 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

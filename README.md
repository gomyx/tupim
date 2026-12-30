# pijuh

pijuh checks CSV files for null diff problems and prints a short, stable report you can diff in CI.

pijuh: compact csv utility for null diff (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because mixed line endings appear when files are concatenated. A related trap is that Excel adds a BOM and may use semicolons in some locales.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m pijuh input.csv
```

Or from code:

```python
from main import run

status = run(["--report", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N rows |

## Edge cases it handles

- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Empty trailing columns change the field count per row.
- Header names often differ only in case, spaces or punctuation.

## FAQ

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

It does not try to repair every malformed row; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Mixed line endings appear when files are concatenated. Excel adds a BOM and may use semicolons in some locales. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Empty trailing columns change the field count per row. Header names often differ only in case, spaces or punctuation. RFC 4180 is followed loosely; quoted newlines inside fields are common.

## Example report

```
pijuh: row 1: fix - mixed line endings appear when files are concatenated
pijuh: row 2: fix - Excel adds a BOM and may use semicolons in some locales
pijuh: row 3: ok - numeric-looking IDs lose leading zeros when opened in spread
pijuh: row 4: ok - empty trailing columns change the field count per row
pijuh: row 5: ok - header names often differ only in case, spaces or punctuatio
pijuh: row 6: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
pijuh: row 7: ok - mixed line endings appear when files are concatenated
pijuh: row 8: warn - Excel adds a BOM and may use semicolons in some locales
pijuh: row 9: ok - numeric-looking IDs lose leading zeros when opened in spread
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

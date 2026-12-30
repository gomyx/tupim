# nituk

nituk grew out of a script I kept copying between projects to handle delim audit in CSV files.

nituk: compact csv utility for delim audit (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: empty trailing columns change the field count per row, and numeric-looking IDs lose leading zeros when opened in spreadsheets.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m nituk input.csv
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
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N rows |

## Edge cases it handles

- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Excel adds a BOM and may use semicolons in some locales.
- Mixed line endings appear when files are concatenated.
- Header names often differ only in case, spaces or punctuation.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.


## Limitations

It does not try to repair every malformed row; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Empty trailing columns change the field count per row. Numeric-looking IDs lose leading zeros when opened in spreadsheets. RFC 4180 is followed loosely; quoted newlines inside fields are common. Excel adds a BOM and may use semicolons in some locales. Mixed line endings appear when files are concatenated. Header names often differ only in case, spaces or punctuation.

## Example report

```
nituk: row 1: fix - empty trailing columns change the field count per row
nituk: row 2: warn - numeric-looking IDs lose leading zeros when opened in spread
nituk: row 3: ok - RFC 4180 is followed loosely; quoted newlines inside fields 
nituk: row 4: ok - Excel adds a BOM and may use semicolons in some locales
nituk: row 5: ok - mixed line endings appear when files are concatenated
nituk: row 6: ok - header names often differ only in case, spaces or punctuatio
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

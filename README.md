# ruxis

ruxis is a small Python tool for indent sort on text strings: it reads input, reports what it finds, and exits with a clear status code.

ruxis: compact text utility for indent sort (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, Unicode normalization (NFC vs NFD) changes byte-level comparisons. Second, whitespace includes more than space and tab in Unicode.

## Usage

```sh
python -m ruxis input.txt
```

Or from code:

```python
from main import run

status = run(["--report", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- A similarity ratio needs a stated denominator to be comparable.
- The longest common subsequence is quadratic in time without pruning.
- Grapheme clusters, not code points, are what users see as characters.
- Case folding is not the same as lowercasing for some scripts.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N strings |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Unicode normalization (NFC vs NFD) changes byte-level comparisons. Whitespace includes more than space and tab in Unicode. A similarity ratio needs a stated denominator to be comparable. The longest common subsequence is quadratic in time without pruning. Grapheme clusters, not code points, are what users see as characters. Case folding is not the same as lowercasing for some scripts.

## Example report

```
ruxis: string 1: warn - Unicode normalization (NFC vs NFD) changes byte-level compar
ruxis: string 2: fix - whitespace includes more than space and tab in Unicode
ruxis: string 3: fix - a similarity ratio needs a stated denominator to be comparab
ruxis: string 4: warn - the longest common subsequence is quadratic in time without 
ruxis: string 5: warn - grapheme clusters, not code points, are what users see as ch
ruxis: string 6: ok - case folding is not the same as lowercasing for some scripts
ruxis: string 7: warn - Unicode normalization (NFC vs NFD) changes byte-level compar
ruxis: string 8: ok - whitespace includes more than space and tab in Unicode
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

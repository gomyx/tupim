# xarip

xarip is a small Python tool for title stats on text strings: it reads input, reports what it finds, and exits with a clear status code.

xarip: compact text utility for title stats (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m xarip input.txt
```

Or from code:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |

## Why

The tool exists because the longest common subsequence is quadratic in time without pruning. A related trap is that whitespace includes more than space and tab in Unicode.

## Edge cases it handles

- Case folding is not the same as lowercasing for some scripts.
- A similarity ratio needs a stated denominator to be comparable.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Small pull requests with a test case are welcome.

## Background

The longest common subsequence is quadratic in time without pruning. Whitespace includes more than space and tab in Unicode. Case folding is not the same as lowercasing for some scripts. A similarity ratio needs a stated denominator to be comparable. Unicode normalization (NFC vs NFD) changes byte-level comparisons. Grapheme clusters, not code points, are what users see as characters.

## Example report

```
xarip: string 1: fix - the longest common subsequence is quadratic in time without 
xarip: string 2: ok - whitespace includes more than space and tab in Unicode
xarip: string 3: fix - case folding is not the same as lowercasing for some scripts
xarip: string 4: fix - a similarity ratio needs a stated denominator to be comparab
xarip: string 5: fix - Unicode normalization (NFC vs NFD) changes byte-level compar
xarip: string 6: fix - grapheme clusters, not code points, are what users see as ch
xarip: string 7: warn - the longest common subsequence is quadratic in time without 
xarip: string 8: ok - whitespace includes more than space and tab in Unicode
xarip: string 9: ok - case folding is not the same as lowercasing for some scripts
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

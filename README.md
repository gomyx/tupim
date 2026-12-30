# jejig

This repository holds jejig, a dependency-free Python helper that makes smart count on text strings predictable.

jejig: compact text utility for smart count (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
python -m jejig input.txt
```

Or from code:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: grapheme clusters, not code points, are what users see as characters, and whitespace includes more than space and tab in Unicode.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Unicode normalization (NFC vs NFD) changes byte-level comparisons.
- A similarity ratio needs a stated denominator to be comparable.
- The longest common subsequence is quadratic in time without pruning.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**What about very large inputs?**
It streams strings where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my text strings?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Grapheme clusters, not code points, are what users see as characters. Whitespace includes more than space and tab in Unicode. Unicode normalization (NFC vs NFD) changes byte-level comparisons. A similarity ratio needs a stated denominator to be comparable. The longest common subsequence is quadratic in time without pruning. Case folding is not the same as lowercasing for some scripts.

## Example report

```
jejig: string 1: ok - grapheme clusters, not code points, are what users see as ch
jejig: string 2: warn - whitespace includes more than space and tab in Unicode
jejig: string 3: warn - Unicode normalization (NFC vs NFD) changes byte-level compar
jejig: string 4: ok - a similarity ratio needs a stated denominator to be comparab
jejig: string 5: warn - the longest common subsequence is quadratic in time without 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

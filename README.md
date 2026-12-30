# goxiw

goxiw grew out of a script I kept copying between projects to handle trim scan in text strings.

goxiw: compact text utility for trim scan (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m goxiw input.txt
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
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N strings |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: the longest common subsequence is quadratic in time without pruning, and Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Edge cases it handles

- A similarity ratio needs a stated denominator to be comparable.
- Case folding is not the same as lowercasing for some scripts.
- Whitespace includes more than space and tab in Unicode.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Small pull requests with a test case are welcome.

## Background

The longest common subsequence is quadratic in time without pruning. Unicode normalization (NFC vs NFD) changes byte-level comparisons. A similarity ratio needs a stated denominator to be comparable. Case folding is not the same as lowercasing for some scripts. Whitespace includes more than space and tab in Unicode. Grapheme clusters, not code points, are what users see as characters.

## Example report

```
goxiw: string 1: ok - the longest common subsequence is quadratic in time without 
goxiw: string 2: warn - Unicode normalization (NFC vs NFD) changes byte-level compar
goxiw: string 3: ok - a similarity ratio needs a stated denominator to be comparab
goxiw: string 4: ok - case folding is not the same as lowercasing for some scripts
goxiw: string 5: ok - whitespace includes more than space and tab in Unicode
goxiw: string 6: ok - grapheme clusters, not code points, are what users see as ch
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

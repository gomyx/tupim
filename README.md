# seheq

seheq checks text strings for trim map problems and prints a short, stable report you can diff in CI.

seheq: compact text utility for trim map (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m seheq input.txt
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
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N strings |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: Unicode normalization (NFC vs NFD) changes byte-level comparisons, and grapheme clusters, not code points, are what users see as characters.

## Edge cases it handles

- Case folding is not the same as lowercasing for some scripts.
- The longest common subsequence is quadratic in time without pruning.
- A similarity ratio needs a stated denominator to be comparable.
- Whitespace includes more than space and tab in Unicode.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my text strings?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Unicode normalization (NFC vs NFD) changes byte-level comparisons. Grapheme clusters, not code points, are what users see as characters. Case folding is not the same as lowercasing for some scripts. The longest common subsequence is quadratic in time without pruning. A similarity ratio needs a stated denominator to be comparable. Whitespace includes more than space and tab in Unicode.

## Example report

```
seheq: string 1: ok - Unicode normalization (NFC vs NFD) changes byte-level compar
seheq: string 2: ok - grapheme clusters, not code points, are what users see as ch
seheq: string 3: warn - case folding is not the same as lowercasing for some scripts
seheq: string 4: warn - the longest common subsequence is quadratic in time without 
seheq: string 5: warn - a similarity ratio needs a stated denominator to be comparab
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

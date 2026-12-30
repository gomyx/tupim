# tuqoc

tuqoc checks text strings for hyphen sort problems and prints a short, stable report you can diff in CI.

tuqoc: compact text utility for hyphen sort (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because grapheme clusters, not code points, are what users see as characters. A related trap is that whitespace includes more than space and tab in Unicode.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m tuqoc input.txt
```

Or from code:

```python
from main import run

status = run(["--fix", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N strings |

## Edge cases it handles

- Case folding is not the same as lowercasing for some scripts.
- A similarity ratio needs a stated denominator to be comparable.
- The longest common subsequence is quadratic in time without pruning.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams strings where the format allows, so memory stays roughly flat.

**Does it change my text strings?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Grapheme clusters, not code points, are what users see as characters. Whitespace includes more than space and tab in Unicode. Case folding is not the same as lowercasing for some scripts. A similarity ratio needs a stated denominator to be comparable. The longest common subsequence is quadratic in time without pruning. Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Example report

```
tuqoc: string 1: ok - grapheme clusters, not code points, are what users see as ch
tuqoc: string 2: fix - whitespace includes more than space and tab in Unicode
tuqoc: string 3: fix - case folding is not the same as lowercasing for some scripts
tuqoc: string 4: warn - a similarity ratio needs a stated denominator to be comparab
tuqoc: string 5: ok - the longest common subsequence is quadratic in time without 
tuqoc: string 6: fix - Unicode normalization (NFC vs NFD) changes byte-level compar
tuqoc: string 7: warn - grapheme clusters, not code points, are what users see as ch
tuqoc: string 8: ok - whitespace includes more than space and tab in Unicode
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

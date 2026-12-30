# qixum

qixum grew out of a script I kept copying between projects to handle entropy lint in text strings.

qixum: compact text utility for entropy lint (python)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
python -m qixum input.txt
```

| Point 1 |
|--------|
| Or from code: |

```python
from main import run

status = run(["--fix", "data.text"])
print(status)
```

| Point 2 |
|--------|
| Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input. |

## Why

| Point 3 |
|--------|
| Most projects meet this problem only at the edges, which is why it is easy to get wrong: a similarity ratio needs a stated denominator to be comparable, and case folding is not the same as lowercasing for some scripts. |

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

| Point 4 |
|--------|
| No runtime dependencies. |
| Tested with Python 3.10+. |

## Edge cases it handles

- The longest common subsequence is quadratic in time without pruning.
- Grapheme clusters, not code points, are what users see as characters.
- Unicode normalization (NFC vs NFD) changes byte-level comparisons.
- Whitespace includes more than space and tab in Unicode.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N strings |
| `--fix` | write a corrected copy next to the input |

## Limitations

| Point 5 |
|--------|
| It does not try to repair every malformed string; it reports what it cannot handle. |

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams strings where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my text strings?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

## Contributing

| Point 6 |
|--------|
| Issues with a minimal failing input are the most useful kind of report. |

## Background

| Point 7 |
|--------|
| A similarity ratio needs a stated denominator to be comparable. |
| Case folding is not the same as lowercasing for some scripts. |
| The longest common subsequence is quadratic in time without pruning. |
| Grapheme clusters, not code points, are what users see as characters. |
| Unicode normalization (NFC vs NFD) changes byte-level comparisons. |
| Whitespace includes more than space and tab in Unicode. |

## Example report

```
qixum: string 1: ok - a similarity ratio needs a stated denominator to be comparab
qixum: string 2: ok - case folding is not the same as lowercasing for some scripts
qixum: string 3: warn - the longest common subsequence is quadratic in time without 
qixum: string 4: ok - grapheme clusters, not code points, are what users see as ch
```

## Testing

| Point 8 |
|--------|
| The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. |
| Add a fixture and an expected report for every bug you fix. |

## Design choices

| Point 9 |
|--------|
| Defaults are strict; flags relax them. |
| There is no configuration file, only flags. |
| The parser never guesses silently; it reports ambiguity. |

## Changelog

- 0.1.0: first release.

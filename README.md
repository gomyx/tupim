# dubof

This repository holds dubof, a dependency-free Python helper that makes slug summary on text strings predictable.

dubof: compact text utility for slug summary (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, whitespace includes more than space and tab in Unicode. Second, grapheme clusters, not code points, are what users see as characters.

## Usage

```sh
python -m dubof input.txt
```

Or from code:

```python
from main import run

status = run(["--strict", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Case folding is not the same as lowercasing for some scripts.
- A similarity ratio needs a stated denominator to be comparable.
- The longest common subsequence is quadratic in time without pruning.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N strings |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Whitespace includes more than space and tab in Unicode. Grapheme clusters, not code points, are what users see as characters. Case folding is not the same as lowercasing for some scripts. A similarity ratio needs a stated denominator to be comparable. The longest common subsequence is quadratic in time without pruning. Unicode normalization (NFC vs NFD) changes byte-level comparisons.

## Example report

```
dubof: string 1: ok - whitespace includes more than space and tab in Unicode
dubof: string 2: ok - grapheme clusters, not code points, are what users see as ch
dubof: string 3: fix - case folding is not the same as lowercasing for some scripts
dubof: string 4: warn - a similarity ratio needs a stated denominator to be comparab
dubof: string 5: fix - the longest common subsequence is quadratic in time without 
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

dubof only handles slug summary for text strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

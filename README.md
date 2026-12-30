# leheb

Use leheb when you want amount guard on monetary amounts to fail loudly in CI instead of quietly in production.

Amount guard checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m leheb sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N amounts |
| `--json` | emit a JSON array of findings |

## The problem

What goes wrong in practice: ISO 4217 codes change when currencies are redenominated; and separately, currencies have different minor units: JPY has none, KWD has three.

## Checks

- Floating-point arithmetic cannot represent most decimal cents exactly.
- Rounding rules (half-even vs half-up) change totals.
- Splitting an amount three ways must place the leftover cent somewhere.
- A symbol like $ is shared by many currencies.

## Common questions

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

ISO 4217 codes change when currencies are redenominated. Currencies have different minor units: JPY has none, KWD has three. Floating-point arithmetic cannot represent most decimal cents exactly. Rounding rules (half-even vs half-up) change totals. Splitting an amount three ways must place the leftover cent somewhere. A symbol like $ is shared by many currencies.

## Example run

```
[FIXABLE] leheb amount=1 ISO 4217 codes change when currencies are redenominated
[WARN] leheb amount=2 currencies have different minor units: JPY has none, KWD has
[WARN] leheb amount=3 floating-point arithmetic cannot represent most decimal cent
[OK] leheb amount=4 rounding rules (half-even vs half-up) change totals
[FIXABLE] leheb amount=5 splitting an amount three ways must place the leftover cent 
[FIXABLE] leheb amount=6 a symbol like $ is shared by many currencies
[FIXABLE] leheb amount=7 ISO 4217 codes change when currencies are redenominated
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

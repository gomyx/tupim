# kijef

kijef validates monetary amounts for interest summary and reports problems in a stable, sortable format.

Interest summary checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m kijef sample.money
```

From code:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N amounts |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## The problem

A symbol like $ is shared by many currencies. That alone justifies a check. Add the fact that splitting an amount three ways must place the leftover cent somewhere.

## Checks

- ISO 4217 codes change when currencies are redenominated.
- Floating-point arithmetic cannot represent most decimal cents exactly.
- Currencies have different minor units: JPY has none, KWD has three.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

A symbol like $ is shared by many currencies. Splitting an amount three ways must place the leftover cent somewhere. ISO 4217 codes change when currencies are redenominated. Floating-point arithmetic cannot represent most decimal cents exactly. Currencies have different minor units: JPY has none, KWD has three. Rounding rules (half-even vs half-up) change totals.

## Example run

```
[FIXABLE] kijef amount=1 a symbol like $ is shared by many currencies
[WARN] kijef amount=2 splitting an amount three ways must place the leftover cent 
[OK] kijef amount=3 ISO 4217 codes change when currencies are redenominated
[WARN] kijef amount=4 floating-point arithmetic cannot represent most decimal cent
[WARN] kijef amount=5 currencies have different minor units: JPY has none, KWD has
[FIXABLE] kijef amount=6 rounding rules (half-even vs half-up) change totals
[OK] kijef amount=7 a symbol like $ is shared by many currencies
[WARN] kijef amount=8 splitting an amount three ways must place the leftover cent 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

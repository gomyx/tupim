# quwot

quwot validates monetary amounts for half stats and reports problems in a stable, sortable format.

Half stats checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: currencies have different minor units: JPY has none, KWD has three. Example two: splitting an amount three ways must place the leftover cent somewhere.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m quwot sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N amounts |

## Checks

- Rounding rules (half-even vs half-up) change totals.
- ISO 4217 codes change when currencies are redenominated.
- Floating-point arithmetic cannot represent most decimal cents exactly.

## Common questions

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

No automatic repair of broken amounts; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Currencies have different minor units: JPY has none, KWD has three. Splitting an amount three ways must place the leftover cent somewhere. Rounding rules (half-even vs half-up) change totals. ISO 4217 codes change when currencies are redenominated. Floating-point arithmetic cannot represent most decimal cents exactly. A symbol like $ is shared by many currencies.

## Example run

```
[WARN] quwot amount=1 currencies have different minor units: JPY has none, KWD has
[OK] quwot amount=2 splitting an amount three ways must place the leftover cent 
[WARN] quwot amount=3 rounding rules (half-even vs half-up) change totals
[OK] quwot amount=4 ISO 4217 codes change when currencies are redenominated
[WARN] quwot amount=5 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] quwot amount=6 a symbol like $ is shared by many currencies
[WARN] quwot amount=7 currencies have different minor units: JPY has none, KWD has
[OK] quwot amount=8 splitting an amount three ways must place the leftover cent 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

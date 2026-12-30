# domat

domat validates monetary amounts for sum fix and reports problems in a stable, sortable format.

Sum fix checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: ISO 4217 codes change when currencies are redenominated. Example two: floating-point arithmetic cannot represent most decimal cents exactly.

## Quick start

```sh
python -m domat sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- A symbol like $ is shared by many currencies.
- Rounding rules (half-even vs half-up) change totals.
- Currencies have different minor units: JPY has none, KWD has three.
- Splitting an amount three ways must place the leftover cent somewhere.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken amounts; they are listed instead.

## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

ISO 4217 codes change when currencies are redenominated. Floating-point arithmetic cannot represent most decimal cents exactly. A symbol like $ is shared by many currencies. Rounding rules (half-even vs half-up) change totals. Currencies have different minor units: JPY has none, KWD has three. Splitting an amount three ways must place the leftover cent somewhere.

## Example run

```
[OK] domat amount=1 ISO 4217 codes change when currencies are redenominated
[WARN] domat amount=2 floating-point arithmetic cannot represent most decimal cent
[OK] domat amount=3 a symbol like $ is shared by many currencies
[FIXABLE] domat amount=4 rounding rules (half-even vs half-up) change totals
[FIXABLE] domat amount=5 currencies have different minor units: JPY has none, KWD has
[FIXABLE] domat amount=6 splitting an amount three ways must place the leftover cent 
[WARN] domat amount=7 ISO 4217 codes change when currencies are redenominated
[WARN] domat amount=8 floating-point arithmetic cannot represent most decimal cent
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

domat only handles sum fix for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

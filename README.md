# datak

datak radofix exists because half fix on monetary amounts kept going wrong in our scripts.

Half fix checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m datak sample.money
```

From code:

```python
from main import run

code = run(["--stop", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Rounding rules (half-even vs half-up) change totals. That alone justifies a check. Add the fact that floating-point arithmetic cannot represent most decimal cents exactly.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- ISO 4217 codes change when currencies are redenominated.
- Currencies have different minor units: JPY has none, KWD has three.
- A symbol like $ is shared by many currencies.
- Splitting an amount three ways must place the leftover cent somewhere.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N amounts |

## Not supported

No automatic repair of broken amounts; they are listed instead.

## Common questions

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

Rounding rules (half-even vs half-up) change totals. Floating-point arithmetic cannot represent most decimal cents exactly. ISO 4217 codes change when currencies are redenominated. Currencies have different minor units: JPY has none, KWD has three. A symbol like $ is shared by many currencies. Splitting an amount three ways must place the leftover cent somewhere.

## Example run

```
[FIXABLE] datak amount=1 rounding rules (half-even vs half-up) change totals
[OK] datak amount=2 floating-point arithmetic cannot represent most decimal cent
[WARN] datak amount=3 ISO 4217 codes change when currencies are redenominated
[FIXABLE] datak amount=4 currencies have different minor units: JPY has none, KWD has
[OK] datak amount=5 a symbol like $ is shared by many currencies
[WARN] datak amount=6 splitting an amount three ways must place the leftover cent 
[OK] datak amount=7 rounding rules (half-even vs half-up) change totals
[OK] datak amount=8 floating-point arithmetic cannot represent most decimal cent
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

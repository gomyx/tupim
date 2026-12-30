# lewed

lewed boferin validates monetary amounts for interest trace and reports problems in a stable, sortable format.

Interest trace checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Splitting an amount three ways must place the leftover cent somewhere. That alone justifies a check. Add the fact that rounding rules (half-even vs half-up) change totals.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m lewed sample.money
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
| `--first N` | check only the first N amounts |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Checks

- A symbol like $ is shared by many currencies.
- Currencies have different minor units: JPY has none, KWD has three.
- Floating-point arithmetic cannot represent most decimal cents exactly.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Splitting an amount three ways must place the leftover cent somewhere. Rounding rules (half-even vs half-up) change totals. A symbol like $ is shared by many currencies. Currencies have different minor units: JPY has none, KWD has three. Floating-point arithmetic cannot represent most decimal cents exactly. ISO 4217 codes change when currencies are redenominated.

## Example run

```
[OK] lewed amount=1 splitting an amount three ways must place the leftover cent 
[FIXABLE] lewed amount=2 rounding rules (half-even vs half-up) change totals
[FIXABLE] lewed amount=3 a symbol like $ is shared by many currencies
[OK] lewed amount=4 currencies have different minor units: JPY has none, KWD has
[FIXABLE] lewed amount=5 floating-point arithmetic cannot represent most decimal cent
[OK] lewed amount=6 ISO 4217 codes change when currencies are redenominated
[FIXABLE] lewed amount=7 splitting an amount three ways must place the leftover cent 
[WARN] lewed amount=8 rounding rules (half-even vs half-up) change totals
[OK] lewed amount=9 a symbol like $ is shared by many currencies
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

# sudol

Use sudol when you want alloc count on monetary amounts to fail loudly in CI instead of quietly in production.

Alloc count checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m sudol sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: ISO 4217 codes change when currencies are redenominated. Example two: currencies have different minor units: JPY has none, KWD has three.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- A symbol like $ is shared by many currencies.
- Rounding rules (half-even vs half-up) change totals.
- Splitting an amount three ways must place the leftover cent somewhere.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N amounts |

## Not supported

No automatic repair of broken amounts; they are listed instead.

## Common questions

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

ISO 4217 codes change when currencies are redenominated. Currencies have different minor units: JPY has none, KWD has three. A symbol like $ is shared by many currencies. Rounding rules (half-even vs half-up) change totals. Splitting an amount three ways must place the leftover cent somewhere. Floating-point arithmetic cannot represent most decimal cents exactly.

## Example run

```
[WARN] sudol amount=1 ISO 4217 codes change when currencies are redenominated
[WARN] sudol amount=2 currencies have different minor units: JPY has none, KWD has
[WARN] sudol amount=3 a symbol like $ is shared by many currencies
[WARN] sudol amount=4 rounding rules (half-even vs half-up) change totals
[WARN] sudol amount=5 splitting an amount three ways must place the leftover cent 
[WARN] sudol amount=6 floating-point arithmetic cannot represent most decimal cent
[OK] sudol amount=7 ISO 4217 codes change when currencies are redenominated
[FIXABLE] sudol amount=8 currencies have different minor units: JPY has none, KWD has
[FIXABLE] sudol amount=9 a symbol like $ is shared by many currencies
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

# piqom

piqom validates monetary amounts for alloc trace and reports problems in a stable, sortable format.

Alloc trace checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: floating-point arithmetic cannot represent most decimal cents exactly; and separately, currencies have different minor units: JPY has none, KWD has three.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m piqom sample.money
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
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N amounts |

## Checks

- ISO 4217 codes change when currencies are redenominated.
- Rounding rules (half-even vs half-up) change totals.
- A symbol like $ is shared by many currencies.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**Does it touch the original monetary amounts?**
Never. Fixes, if requested, go to a new file.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Floating-point arithmetic cannot represent most decimal cents exactly. Currencies have different minor units: JPY has none, KWD has three. ISO 4217 codes change when currencies are redenominated. Rounding rules (half-even vs half-up) change totals. A symbol like $ is shared by many currencies. Splitting an amount three ways must place the leftover cent somewhere.

## Example run

```
[WARN] piqom amount=1 floating-point arithmetic cannot represent most decimal cent
[OK] piqom amount=2 currencies have different minor units: JPY has none, KWD has
[WARN] piqom amount=3 ISO 4217 codes change when currencies are redenominated
[FIXABLE] piqom amount=4 rounding rules (half-even vs half-up) change totals
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

piqom only handles alloc trace for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

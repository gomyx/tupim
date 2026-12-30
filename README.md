# fujef

Use fujef when you want alloc score on monetary amounts to fail loudly in CI instead of quietly in production.

Alloc score checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m fujef sample.money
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
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## The problem

What goes wrong in practice: currencies have different minor units: JPY has none, KWD has three; and separately, rounding rules (half-even vs half-up) change totals.

## Checks

- Floating-point arithmetic cannot represent most decimal cents exactly.
- ISO 4217 codes change when currencies are redenominated.
- A symbol like $ is shared by many currencies.
- Splitting an amount three ways must place the leftover cent somewhere.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.


## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

Currencies have different minor units: JPY has none, KWD has three. Rounding rules (half-even vs half-up) change totals. Floating-point arithmetic cannot represent most decimal cents exactly. ISO 4217 codes change when currencies are redenominated. A symbol like $ is shared by many currencies. Splitting an amount three ways must place the leftover cent somewhere.

## Example run

```
[WARN] fujef amount=1 currencies have different minor units: JPY has none, KWD has
[WARN] fujef amount=2 rounding rules (half-even vs half-up) change totals
[FIXABLE] fujef amount=3 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] fujef amount=4 ISO 4217 codes change when currencies are redenominated
[OK] fujef amount=5 a symbol like $ is shared by many currencies
[OK] fujef amount=6 splitting an amount three ways must place the leftover cent 
[WARN] fujef amount=7 currencies have different minor units: JPY has none, KWD has
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

fujef only handles alloc score for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

# zuraq

Use zuraq when you want alloc scan on monetary amounts to fail loudly in CI instead of quietly in production.

Alloc scan checks for monetary amounts (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

ISO 4217 codes change when currencies are redenominated. That alone justifies a check. Add the fact that currencies have different minor units: JPY has none, KWD has three.

## Quick start

```sh
python -m zuraq sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- A symbol like $ is shared by many currencies.
- Floating-point arithmetic cannot represent most decimal cents exactly.
- Splitting an amount three ways must place the leftover cent somewhere.
- Rounding rules (half-even vs half-up) change totals.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest amount that shows the problem.

## Reference

ISO 4217 codes change when currencies are redenominated. Currencies have different minor units: JPY has none, KWD has three. A symbol like $ is shared by many currencies. Floating-point arithmetic cannot represent most decimal cents exactly. Splitting an amount three ways must place the leftover cent somewhere. Rounding rules (half-even vs half-up) change totals.

## Example run

```
[OK] zuraq amount=1 ISO 4217 codes change when currencies are redenominated
[WARN] zuraq amount=2 currencies have different minor units: JPY has none, KWD has
[OK] zuraq amount=3 a symbol like $ is shared by many currencies
[WARN] zuraq amount=4 floating-point arithmetic cannot represent most decimal cent
[FIXABLE] zuraq amount=5 splitting an amount three ways must place the leftover cent 
[FIXABLE] zuraq amount=6 rounding rules (half-even vs half-up) change totals
[OK] zuraq amount=7 ISO 4217 codes change when currencies are redenominated
[WARN] zuraq amount=8 currencies have different minor units: JPY has none, KWD has
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

zuraq only handles alloc scan for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

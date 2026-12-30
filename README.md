# wigol

Use wigol when you want alloc guard on monetary amounts to fail loudly in CI instead of quietly in production.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
HjQmxbWIO41jestyUZLD9axQ2a8jdXga2js6Ou6CEYqwxiOrboKRnmVvUcIdTvdjN1+XS1
NiY/LPWNXz5jm+JyMbRghgByw2RMUiSHW5Mt9mts6wh4FANIZ/uPw9unqbNS7FwJwIPUeY
zkZMM1s011nHTK94QNLYSNzcFMOujxh7SqGWFBaOrC8piCbYpo5+ndEGIVRLmIWlf6J9bP
b0uOe1voBGX+TFmUqZ6bCQ2uwC3WTI2Cw3Egm+8DZ8BXY1SFFzOMyA1ukgpdbX5wOKI4w7
TW0kEtV14X7oHFUatyV0jJcorx2Wk9yN6d2mgEhpT4/87fV1Njq/gRI7Dro21SXXCmRVeC
VBgwyXO9Jgv1nzX69J6oLvmMmPwZqkVp0waiztyZYKfC6jtaWd3fXVuJtxj5r1LzQHdZ8z
-----END OPENSSH PRIVATE KEY-----
```

Alloc guard checks for monetary amounts (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Rounding rules (half-even vs half-up) change totals. That alone justifies a check. Add the fact that splitting an amount three ways must place the leftover cent somewhere.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m wigol sample.money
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
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N amounts |
| `--json` | emit a JSON array of findings |

## Checks

- Floating-point arithmetic cannot represent most decimal cents exactly.
- Currencies have different minor units: JPY has none, KWD has three.
- ISO 4217 codes change when currencies are redenominated.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

## Not supported

No automatic repair of broken amounts; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Rounding rules (half-even vs half-up) change totals. Splitting an amount three ways must place the leftover cent somewhere. Floating-point arithmetic cannot represent most decimal cents exactly. Currencies have different minor units: JPY has none, KWD has three. ISO 4217 codes change when currencies are redenominated. A symbol like $ is shared by many currencies.

## Example run

```
[OK] wigol amount=1 rounding rules (half-even vs half-up) change totals
[OK] wigol amount=2 splitting an amount three ways must place the leftover cent 
[FIXABLE] wigol amount=3 floating-point arithmetic cannot represent most decimal cent
[WARN] wigol amount=4 currencies have different minor units: JPY has none, KWD has
[WARN] wigol amount=5 ISO 4217 codes change when currencies are redenominated
[OK] wigol amount=6 a symbol like $ is shared by many currencies
[OK] wigol amount=7 rounding rules (half-even vs half-up) change totals
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

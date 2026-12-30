# kawis

kawis validates monetary amounts for crypto summary and reports problems in a stable, sortable format.

Crypto summary checks for monetary amounts (python, single file, no dependencies)

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

```sh
python -m kawis sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

Rounding rules (half-even vs half-up) change totals. That alone justifies a check. Add the fact that floating-point arithmetic cannot represent most decimal cents exactly.

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

- Splitting an amount three ways must place the leftover cent somewhere.
- ISO 4217 codes change when currencies are redenominated.
- Currencies have different minor units: JPY has none, KWD has three.
- A symbol like $ is shared by many currencies.

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N amounts |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

Pathological inputs may be slow; correctness wins.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads amounts incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

Pull requests should add a test that fails before the fix.

Rounding rules (half-even vs half-up) change totals. Floating-point arithmetic cannot represent most decimal cents exactly. Splitting an amount three ways must place the leftover cent somewhere. ISO 4217 codes change when currencies are redenominated. Currencies have different minor units: JPY has none, KWD has three. A symbol like $ is shared by many currencies.

```
[FIXABLE] kawis amount=1 rounding rules (half-even vs half-up) change totals
[WARN] kawis amount=2 floating-point arithmetic cannot represent most decimal cent
[OK] kawis amount=3 splitting an amount three ways must place the leftover cent 
[WARN] kawis amount=4 ISO 4217 codes change when currencies are redenominated
[FIXABLE] kawis amount=5 currencies have different minor units: JPY has none, KWD has
[OK] kawis amount=6 a symbol like $ is shared by many currencies
```

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

Stable ordering of results. Fails closed; options open it up. Results on stdout, errors on stderr.

- 0.1.0 published as a GitHub release.

kawis only handles crypto summary for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

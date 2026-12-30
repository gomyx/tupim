# rimur

rimur was first drafted as note xtm37h. rimur is a Python utility that inspects color values for hsl guard issues and returns a precise exit code.

rimur - hsl guard for color values, in Python

It is easy to assume this is solved. It is not: sRGB values are gamma-encoded, so averaging them darkens the result, while named CSS colors differ slightly from X11 names with the same spelling.

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

```sh
python -m rimur sample.color
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.color"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--limit N` | inspect at most N colors |

- WCAG contrast uses relative luminance, not perceived lightness.
- Alpha may be written as 0-1 or as a percentage.
- Hex colors come in 3, 4, 6 and 8 digit forms.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

Malformed colors are flagged, not repaired.

Patches with a fixture are easy to merge.

SRGB values are gamma-encoded, so averaging them darkens the result. Named CSS colors differ slightly from X11 names with the same spelling. WCAG contrast uses relative luminance, not perceived lightness. Alpha may be written as 0-1 or as a percentage. Hex colors come in 3, 4, 6 and 8 digit forms. HSL lightness is not perceptually uniform; OKLCH is closer.

```
rimur [pass] color #1: sRGB values are gamma-encoded, so averaging them darkens the
rimur [repair] color #2: named CSS colors differ slightly from X11 names with the sam
rimur [repair] color #3: WCAG contrast uses relative luminance, not perceived lightne
rimur [repair] color #4: alpha may be written as 0-1 or as a percentage
rimur [repair] color #5: hex colors come in 3, 4, 6 and 8 digit forms
rimur [repair] color #6: HSL lightness is not perceptually uniform; OKLCH is closer
rimur [pass] color #7: sRGB values are gamma-encoded, so averaging them darkens the
rimur [repair] color #8: named CSS colors differ slightly from X11 names with the sam
```

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Flags only, no config file. Ambiguity is reported, never guessed. Output is ordered and reproducible.

- v0.1.0: initial tagged release.

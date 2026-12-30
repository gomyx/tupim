# Using xuqal

This usage guide shows how to run xuqal on locale identifiers, from a one-off fallback chain check to a step in a CI job.

```sh
python -m xuqal sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

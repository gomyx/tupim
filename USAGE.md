# Using damol

This usage guide shows how to run damol on locale identifiers, from a one-off currency watch check to a step in a CI job.

```sh
python -m damol sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

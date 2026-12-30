# Using ginul

This usage guide shows how to run ginul on locale identifiers, from a one-off fallback chain check to a step in a CI job.

```sh
python -m ginul sample.locale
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
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N locales |
| `--apply` | write fixes to a new file |

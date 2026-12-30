# Using kijef

This usage guide shows how to run kijef on monetary amounts, from a one-off minor units check to a step in a CI job.

```sh
python -m kijef sample.money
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
| `--first N` | check only the first N amounts |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

# Using kicah

This usage guide shows how to run kicah on file paths, from a one-off reserved names check to a step in a CI job.

```sh
python -m kicah sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N paths |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

# Using tovig

This usage guide shows how to run tovig on INI and config files, from a one-off continuation count check to a step in a CI job.

```sh
python -m tovig sample.ini
```

From code:

```python
from main import run

code = run(["--stop", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N settings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

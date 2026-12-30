# Using dunur

This usage guide shows how to run dunur on INI and config files, from a one-off include diff check to a step in a CI job.

```sh
python -m dunur sample.ini
```

From code:

```python
from main import run

code = run(["--apply", "sample.ini"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N settings |

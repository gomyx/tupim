# Using denub

This usage guide shows how to run denub on archives, from a one-off zip64 scan check to a step in a CI job.

```sh
python -m denub sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N entrys |
| `--no-output` | only the exit status matters |

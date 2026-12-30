# Using nagip

This usage guide shows how to run nagip on calendar files, from a one-off central dir check to a step in a CI job.

```sh
python -m nagip sample.ical
```

From code:

```python
from main import run

code = run(["--json", "sample.ical"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

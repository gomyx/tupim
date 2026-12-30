# Using jedet

This usage guide shows how to run jedet on archives, from a one-off central dir check to a step in a CI job.

```sh
python -m jedet sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N entrys |
| `--stop` | halt after the first failing check |

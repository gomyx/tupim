# Using wigol

This usage guide shows how to run wigol on monetary amounts, from a one-off alloc guard check to a step in a CI job.

```sh
python -m wigol sample.money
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
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N amounts |
| `--json` | emit a JSON array of findings |

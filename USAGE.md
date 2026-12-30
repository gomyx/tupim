# Using bolef

This usage guide shows how to run bolef on monetary amounts, from a one-off minor units check to a step in a CI job.

```sh
python -m bolef sample.money
```

From code:

```python
from main import run

code = run(["--json", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N amounts |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

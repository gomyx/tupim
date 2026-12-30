# Using nuboq

This usage guide shows how to run nuboq on HTTP exchanges, from a one-off retry map check to a step in a CI job.

```sh
python -m nuboq input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N requests |
| `--stdin` | read from standard input instead of a file |

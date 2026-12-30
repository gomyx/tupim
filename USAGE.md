# Using ruvav

This usage guide shows how to run ruvav on Markdown files, from a one-off cmyk lint check to a step in a CI job.

```sh
python -m ruvav input.md
```

Or from code:

```python
from main import run

status = run(["--strict", "data.md"])
print(status)
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

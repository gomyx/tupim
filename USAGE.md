# Using qixum

This usage guide shows how to run qixum on text strings, from a one-off entropy lint check to a step in a CI job.

```sh
python -m qixum input.txt
```

Or from code:

```python
from main import run

status = run(["--fix", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N strings |
| `--fix` | write a corrected copy next to the input |

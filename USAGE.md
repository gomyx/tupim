# Using sefob

This usage guide shows how to run sefob on media types, from a one-off meta charset check to a step in a CI job.

```sh
python -m sefob sample.mime
```

From code:

```python
from main import run

code = run(["--stop", "sample.mime"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

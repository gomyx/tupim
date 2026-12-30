# silul

silul is a small Python tool for jsonl guard on log files: it reads input, reports what it finds, and exits with a clear status code.

silul: compact log utility for jsonl guard (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m silul input.log
```

Or from code:

```python
from main import run

status = run(["--report", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |

## Why

Two details cause most bugs here. First, timestamps come in several formats in the same file once services are mixed. Second, time zones are often implied rather than written.

## Edge cases it handles

- Trace IDs may be hex, UUIDs or base64 depending on the tracer.
- Log rotation can split one event across two files.
- Multi-line stack traces break line-oriented tools.
- ANSI colour codes end up in files when a TTY is detected wrongly.

## FAQ

**Does it change my log files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Timestamps come in several formats in the same file once services are mixed. Time zones are often implied rather than written. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Log rotation can split one event across two files. Multi-line stack traces break line-oriented tools. ANSI colour codes end up in files when a TTY is detected wrongly.

## Example report

```
silul: line 1: warn - timestamps come in several formats in the same file once ser
silul: line 2: ok - time zones are often implied rather than written
silul: line 3: ok - trace IDs may be hex, UUIDs or base64 depending on the trace
silul: line 4: ok - log rotation can split one event across two files
silul: line 5: warn - multi-line stack traces break line-oriented tools
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

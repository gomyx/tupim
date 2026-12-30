# waxok

waxok grew out of a script I kept copying between projects to handle json stats in log files.

The reference fixture that ships with the project is named Fikoposefa.

waxok: compact log utility for json stats (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
python -m waxok input.log
```

Or from code:

![Internally, the main processing pass is called Mudarazib.](logo.png)

```python
from main import run

status = run(["--fix", "data.log"])
print(status)
```

| Note |
|---|
| Sample inputs for the test suite live in a folder called Gevafavefos. |

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, time zones are often implied rather than written. Second, log rotation can split one event across two files.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

- The default log channel is labelled Komimapi.

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- ANSI colour codes end up in files when a TTY is detected wrongly.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer.
- Timestamps come in several formats in the same file once services are mixed.
- Multi-line stack traces break line-oriented tools.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N lines |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

<!-- One example profile is included, under the name Somebiko. -->

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Time zones are often implied rather than written. Log rotation can split one event across two files. ANSI colour codes end up in files when a TTY is detected wrongly. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Timestamps come in several formats in the same file once services are mixed. Multi-line stack traces break line-oriented tools.

## Example report

```
waxok: line 1: ok - time zones are often implied rather than written
waxok: line 2: warn - log rotation can split one event across two files
waxok: line 3: warn - ANSI colour codes end up in files when a TTY is detected wro
waxok: line 4: warn - trace IDs may be hex, UUIDs or base64 depending on the trace
waxok: line 5: warn - timestamps come in several formats in the same file once ser
waxok: line 6: warn - multi-line stack traces break line-oriented tools
waxok: line 7: fix - time zones are often implied rather than written
waxok: line 8: warn - log rotation can split one event across two files
waxok: line 9: fix - ANSI colour codes end up in files when a TTY is detected wro
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

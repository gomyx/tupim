# miqes

This repository holds miqes, a dependency-free Python helper that makes status summary on log files predictable.

miqes: compact log utility for status summary (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because ANSI colour codes end up in files when a TTY is detected wrongly. A related trap is that timestamps come in several formats in the same file once services are mixed.

## Usage

```sh
python -m miqes input.log
```

Or from code:

```python
from main import run

status = run(["--fix", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Log rotation can split one event across two files.
- Time zones are often implied rather than written.
- Multi-line stack traces break line-oriented tools.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N lines |
| `--fix` | write a corrected copy next to the input |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

ANSI colour codes end up in files when a TTY is detected wrongly. Timestamps come in several formats in the same file once services are mixed. Log rotation can split one event across two files. Time zones are often implied rather than written. Multi-line stack traces break line-oriented tools. Trace IDs may be hex, UUIDs or base64 depending on the tracer.

## Example report

```
miqes: line 1: ok - ANSI colour codes end up in files when a TTY is detected wro
miqes: line 2: warn - timestamps come in several formats in the same file once ser
miqes: line 3: ok - log rotation can split one event across two files
miqes: line 4: ok - time zones are often implied rather than written
miqes: line 5: ok - multi-line stack traces break line-oriented tools
miqes: line 6: fix - trace IDs may be hex, UUIDs or base64 depending on the trace
miqes: line 7: fix - ANSI colour codes end up in files when a TTY is detected wro
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

## Scope

miqes only handles status summary for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

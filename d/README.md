# goluv

goluv checks network identifiers for port guard problems and prints a short, stable report you can diff in CI.

goluv: compact net utility for port guard (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, zone identifiers such as %eth0 are part of link-local IPv6 text. Second, leading zeros in dotted IPv4 are octal to some libraries.

## Usage

```sh
python -m goluv input.net
```

Or from code:

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- CIDR blocks with host bits set are accepted by some tools and rejected by others.
- IPv6 addresses have several valid textual forms for the same value.
- 4-byte ASNs can be written as plain integers or in asdot notation.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Zone identifiers such as %eth0 are part of link-local IPv6 text. Leading zeros in dotted IPv4 are octal to some libraries. CIDR blocks with host bits set are accepted by some tools and rejected by others. IPv6 addresses have several valid textual forms for the same value. 4-byte ASNs can be written as plain integers or in asdot notation. Private and reserved ranges change slowly but do change (RFC 6890 and successors).

## Example report

```
goluv: record 1: fix - zone identifiers such as %eth0 are part of link-local IPv6 t
goluv: record 2: warn - leading zeros in dotted IPv4 are octal to some libraries
goluv: record 3: warn - CIDR blocks with host bits set are accepted by some tools an
goluv: record 4: warn - IPv6 addresses have several valid textual forms for the same
goluv: record 5: warn - 4-byte ASNs can be written as plain integers or in asdot not
goluv: record 6: ok - private and reserved ranges change slowly but do change (RFC
goluv: record 7: warn - zone identifiers such as %eth0 are part of link-local IPv6 t
goluv: record 8: warn - leading zeros in dotted IPv4 are octal to some libraries
goluv: record 9: warn - CIDR blocks with host bits set are accepted by some tools an
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

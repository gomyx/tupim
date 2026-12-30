# rodak

rodak checks network identifiers for cidr count problems and prints a short, stable report you can diff in CI.

rodak: compact net utility for cidr count (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, leading zeros in dotted IPv4 are octal to some libraries. Second, zone identifiers such as %eth0 are part of link-local IPv6 text.

## Usage

```sh
python -m rodak input.net
```

Or from code:

```python
from main import run

status = run(["--fix", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- 4-byte ASNs can be written as plain integers or in asdot notation.
- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- IPv6 addresses have several valid textual forms for the same value.
- CIDR blocks with host bits set are accepted by some tools and rejected by others.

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
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Leading zeros in dotted IPv4 are octal to some libraries. Zone identifiers such as %eth0 are part of link-local IPv6 text. 4-byte ASNs can be written as plain integers or in asdot notation. Private and reserved ranges change slowly but do change (RFC 6890 and successors). IPv6 addresses have several valid textual forms for the same value. CIDR blocks with host bits set are accepted by some tools and rejected by others.

Leading zeros in dotted IPv4 are octal to some libraries. Zone identifiers such as %eth0 are part of link-local IPv6 text. 4-byte ASNs can be written as plain integers or in asdot notation. Private and reserved ranges change slowly but do change (RFC 6890 and successors). IPv6 addresses have several valid textual forms for the same value. CIDR blocks with host bits set are accepted by some tools and rejected by others.

## Example report

```
rodak: record 1: warn - leading zeros in dotted IPv4 are octal to some libraries
rodak: record 2: warn - zone identifiers such as %eth0 are part of link-local IPv6 t
rodak: record 3: ok - 4-byte ASNs can be written as plain integers or in asdot not
rodak: record 4: warn - private and reserved ranges change slowly but do change (RFC
rodak: record 5: warn - IPv6 addresses have several valid textual forms for the same
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

rodak only handles cidr count for network identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

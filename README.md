# tevof

This repository holds tevof, a dependency-free Python helper that makes dhcp lint on network identifiers predictable.

tevof: compact net utility for dhcp lint (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: CIDR blocks with host bits set are accepted by some tools and rejected by others, and zone identifiers such as %eth0 are part of link-local IPv6 text.

## Usage

```sh
python -m tevof input.net
```

Or from code:

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- 4-byte ASNs can be written as plain integers or in asdot notation.
- IPv6 addresses have several valid textual forms for the same value.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

CIDR blocks with host bits set are accepted by some tools and rejected by others. Zone identifiers such as %eth0 are part of link-local IPv6 text. Private and reserved ranges change slowly but do change (RFC 6890 and successors). 4-byte ASNs can be written as plain integers or in asdot notation. IPv6 addresses have several valid textual forms for the same value. Leading zeros in dotted IPv4 are octal to some libraries.

## Example report

```
tevof: record 1: fix - CIDR blocks with host bits set are accepted by some tools an
tevof: record 2: ok - zone identifiers such as %eth0 are part of link-local IPv6 t
tevof: record 3: fix - private and reserved ranges change slowly but do change (RFC
tevof: record 4: fix - 4-byte ASNs can be written as plain integers or in asdot not
tevof: record 5: fix - IPv6 addresses have several valid textual forms for the same
tevof: record 6: fix - leading zeros in dotted IPv4 are octal to some libraries
tevof: record 7: warn - CIDR blocks with host bits set are accepted by some tools an
tevof: record 8: warn - zone identifiers such as %eth0 are part of link-local IPv6 t
tevof: record 9: warn - private and reserved ranges change slowly but do change (RFC
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

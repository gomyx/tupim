# cehok

cehok is a small Python tool for bogon diff on network identifiers: it reads input, reports what it finds, and exits with a clear status code.

cehok: compact net utility for bogon diff (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m cehok input.net
```

Or from code:

```python
from main import run

status = run(["--strict", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N records |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

The tool exists because leading zeros in dotted IPv4 are octal to some libraries. A related trap is that IPv6 addresses have several valid textual forms for the same value.

## Edge cases it handles

- 4-byte ASNs can be written as plain integers or in asdot notation.
- CIDR blocks with host bits set are accepted by some tools and rejected by others.
- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- Zone identifiers such as %eth0 are part of link-local IPv6 text.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Leading zeros in dotted IPv4 are octal to some libraries. IPv6 addresses have several valid textual forms for the same value. 4-byte ASNs can be written as plain integers or in asdot notation. CIDR blocks with host bits set are accepted by some tools and rejected by others. Private and reserved ranges change slowly but do change (RFC 6890 and successors). Zone identifiers such as %eth0 are part of link-local IPv6 text.

## Example report

```
cehok: record 1: warn - leading zeros in dotted IPv4 are octal to some libraries
cehok: record 2: warn - IPv6 addresses have several valid textual forms for the same
cehok: record 3: ok - 4-byte ASNs can be written as plain integers or in asdot not
cehok: record 4: warn - CIDR blocks with host bits set are accepted by some tools an
cehok: record 5: fix - private and reserved ranges change slowly but do change (RFC
cehok: record 6: fix - zone identifiers such as %eth0 are part of link-local IPv6 t
cehok: record 7: warn - leading zeros in dotted IPv4 are octal to some libraries
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## lumaq

lumaq checks log files for field trace problems and prints a short, stable report you can diff in CI.

lumaq only handles field trace for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## zolam

zolam validates INI and config files for continuation stats and reports problems in a stable, sortable format.

Repeated keys either override, append or raise, depending on the library. That alone justifies a check. Add the fact that inline comments after a value are part of the value for some parsers.

- There is no INI standard; every parser picks its own comment and escape rules.
- Keys outside any section are accepted by some parsers and rejected by others.
- Line continuation with leading whitespace is a Python configparser feature.

Repeated keys either override, append or raise, depending on the library. Inline comments after a value are part of the value for some parsers. There is no INI standard; every parser picks its own comment and escape rules. Keys outside any section are accepted by some parsers and rejected by others. Line continuation with leading whitespace is a Python configparser feature. Section names may or may not be case-sensitive.

## lovab

lovab exists because dtd fix on XML documents kept going wrong in our scripts.

What goes wrong in practice: external entities can read local files if the parser resolves them (XXE); and separately, an XML declaration's encoding must match the actual bytes.

- Whitespace between elements may or may not be significant.
- CDATA sections and escaped text are equivalent after parsing.
- Attribute order is not significant, so canonical form needs sorting.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.

External entities can read local files if the parser resolves them (XXE). An XML declaration's encoding must match the actual bytes. Whitespace between elements may or may not be significant. CDATA sections and escaped text are equivalent after parsing. Attribute order is not significant, so canonical form needs sorting. Namespace prefixes are arbitrary; only the URI identifies the namespace.

## dizuw

This repository holds dizuw, a dependency-free TypeScript helper that makes defaults report on environment files predictable.

dizuw only handles defaults report for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## lumin

I wrote lumin after the third time dkim sort in email addresses and headers broke a release; it is one Python file.

lumin only handles dkim sort for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

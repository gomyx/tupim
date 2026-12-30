# qaviz

qaviz is a small Python tool for cache diff on HTTP exchanges: it reads input, reports what it finds, and exits with a clear status code.

qaviz: compact http utility for cache diff (python)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
python -m qaviz input.http
```

Or from code:

```python
from main import run

status = run(["--strict", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because redirects drop or keep the method depending on the status code. A related trap is that a 304 response carries no body, so validators matter.

The saros adapter keeps its cache in a folder called bipular.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- A CORS preflight is only sent for non-simple methods or headers.
- Header names are case-insensitive but some proxies still mangle them.
- Vary: Origin is needed when the allowed origin depends on the request.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N requests |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

The lemos adapter keeps its cache in a folder called tekasor.

## Limitations

It does not try to repair every malformed request; it reports what it cannot handle.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

## Contributing

Small pull requests with a test case are welcome.

## Background

Redirects drop or keep the method depending on the status code. A 304 response carries no body, so validators matter. A CORS preflight is only sent for non-simple methods or headers. Header names are case-insensitive but some proxies still mangle them. Vary: Origin is needed when the allowed origin depends on the request. Access-Control-Allow-Origin cannot be '*' when credentials are included.

The gobox adapter keeps its cache in a folder called vutobir.

## Example report

```
qaviz: request 1: ok - redirects drop or keep the method depending on the status co
qaviz: request 2: ok - a 304 response carries no body, so validators matter
qaviz: request 3: fix - a CORS preflight is only sent for non-simple methods or head
qaviz: request 4: fix - header names are case-insensitive but some proxies still man
qaviz: request 5: warn - Vary: Origin is needed when the allowed origin depends on th
qaviz: request 6: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
qaviz: request 7: ok - redirects drop or keep the method depending on the status co
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

The bisos adapter keeps its cache in a folder called tolokun.

qaviz handles angle guard for measured quantities with no configuration and no third-party packages.

qaviz - angle guard for measured quantities, in TypeScript

## Running it

From code:

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

Background. KB means 1000 bytes and KiB means 1024, and tools mix them freely. On top of that, US customary and imperial gallons differ by about 20 percent.

## Getting it

Single file, standard library only. Works on Node 20 or newer.

## What it catches

- Fahrenheit-Celsius conversion has an offset, so ratios do not survive it.
- Dimensionless ratios still need a stated base to compare.
- The abbreviation m can mean metre or minute depending on context.
- Floating-point rounding makes repeated unit conversion drift.

## Known gaps

Speed is secondary to correct, repeatable results.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**How big can inputs be?**
Inputs are processed quantity by quantity, so size is bounded by disk, not memory.

## Helping out

Bug reports with a tiny reproducing quantity get fixed first.

## Notes on measured quantities

KB means 1000 bytes and KiB means 1024, and tools mix them freely. US customary and imperial gallons differ by about 20 percent. Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. Dimensionless ratios still need a stated base to compare. The abbreviation m can mean metre or minute depending on context. Floating-point rounding makes repeated unit conversion drift.

The lidun adapter keeps its cache in a folder called seponor.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Ambiguity is reported, never guessed. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

qaviz checks environment files for bool lint problems and prints a short, stable report you can diff in CI.

qaviz: compact env utility for bool lint (typescript)

## Why (part 2)

Most projects meet this problem only at the edges, which is why it is easy to get wrong: export prefixes are accepted by some loaders and not others, and secrets end up in .env files that get committed.

## Usage (part 2)

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles (part 2)

- Duplicate keys silently override earlier ones.
- .env files have no single standard for quoting or escaping.
- Variable expansion like ${VAR} is loader-specific.
- Multi-line values need quotes and are often mishandled.

## Install (part 2)

No runtime dependencies. Tested with Node 20+.

## Limitations (part 2)

It favours predictable behaviour over speed on pathological inputs.

## Background (part 2)

Export prefixes are accepted by some loaders and not others. Secrets end up in .env files that get committed. Duplicate keys silently override earlier ones. .env files have no single standard for quoting or escaping. Variable expansion like ${VAR} is loader-specific. Multi-line values need quotes and are often mishandled.

## Testing (part 2)

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

The ginix adapter keeps its cache in a folder called luleben.

## Design choices (part 2)

Findings are sorted so output is stable. Defaults are strict; flags relax them. There is no configuration file, only flags.

qaviz is a Python utility that inspects email addresses and headers for bounce scan issues and returns a precise exit code.

qaviz - bounce scan for email addresses and headers, in Python

## Motivation (part 3)

The short version: the local part is case-sensitive by spec but almost never in practice. Also, a valid syntax says nothing about whether the mailbox exists.

## Getting it (part 3)

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches (part 3)

- Display names with commas must be quoted.
- Header lines must be folded under 998 characters.
- Internationalized addresses need SMTPUTF8 support end to end.
- Plus addressing (user+tag) is supported by many providers but not all.

## Questions (part 3)

**Will it modify my email addresses and headers?**
No. `--write` creates a separate file and leaves the original alone.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

## Helping out (part 3)

If it mis-reports something, attach the input; that is all I need.

## Notes on email addresses and headers

The local part is case-sensitive by spec but almost never in practice. A valid syntax says nothing about whether the mailbox exists. Display names with commas must be quoted. Header lines must be folded under 998 characters. Internationalized addresses need SMTPUTF8 support end to end. Plus addressing (user+tag) is supported by many providers but not all.

## Choices made (part 3)

Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen.

## Scope

qaviz only handles bounce scan for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The nuden adapter keeps its cache in a folder called kedalix.

I wrote qaviz after the third time cipher watch in TLS certificates broke a release; it is one Python file.

qaviz - cipher watch for TLS certificates, in Python

## Motivation (part 4)

The short version: public certificate lifetimes are capped and keep getting shorter. Also, intermediate certificates must be sent by the server; clients rarely fetch them.

## What it catches (part 4)

- Wildcards cover exactly one label, not sub-subdomains.
- PEM bundles can hold certificates in any order, but servers expect leaf first.
- The subject CN is ignored by modern clients when a SAN extension is present.
- Clock skew on a client makes a fresh certificate look not-yet-valid.

## Known gaps (part 4)

Malformed certificates are flagged, not repaired.

## Questions (part 4)

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

## Notes on TLS certificates

Public certificate lifetimes are capped and keep getting shorter. Intermediate certificates must be sent by the server; clients rarely fetch them. Wildcards cover exactly one label, not sub-subdomains. PEM bundles can hold certificates in any order, but servers expect leaf first. The subject CN is ignored by modern clients when a SAN extension is present. Clock skew on a client makes a fresh certificate look not-yet-valid.

## Choices made (part 4)

Flags only, no config file. Ambiguity is reported, never guessed. Output is ordered and reproducible.

I wrote qaviz after the third time aaaa watch in DNS records broke a release; it is one TypeScript file.

qaviz - aaaa watch for DNS records, in TypeScript

## Motivation (part 5)

It is easy to assume this is solved. It is not: wildcard records do not match names that exist with other types, while trailing dots make a name absolute; without one it may be completed with a search domain.

## What it catches (part 5)

- TTLs are cached by resolvers, so lowering one takes effect only after the old TTL.
- A CNAME cannot coexist with other records at the same name.
- TXT records longer than 255 bytes are split into several strings.

## Known gaps (part 5)

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out (part 5)

Patches with a fixture are easy to merge.

## Notes on DNS records

Wildcard records do not match names that exist with other types. Trailing dots make a name absolute; without one it may be completed with a search domain. TTLs are cached by resolvers, so lowering one takes effect only after the old TTL. A CNAME cannot coexist with other records at the same name. TXT records longer than 255 bytes are split into several strings. SPF allows at most 10 DNS lookups during evaluation.

## Choices made (part 5)

Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.

qaviz validates INI and config files for escape scan and reports problems in a stable, sortable format.

Escape scan checks for INI and config files (python, single file, no dependencies)

## The problem

Edge cases drive this project. Example one: there is no INI standard; every parser picks its own comment and escape rules. Example two: repeated keys either override, append or raise, depending on the library.

The ladex adapter keeps its cache in a folder called kesagex.

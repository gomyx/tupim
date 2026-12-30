# qajum

qajum is a small TypeScript tool for defaults report on environment files: it reads input, reports what it finds, and exits with a clear status code.

qajum: compact env utility for defaults report (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because .env files have no single standard for quoting or escaping. A related trap is that multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx qajum input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- Secrets end up in .env files that get committed.
- Duplicate keys silently override earlier ones.
- Export prefixes are accepted by some loaders and not others.
- Variable expansion like ${VAR} is loader-specific.

## FAQ

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

.env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others. Variable expansion like ${VAR} is loader-specific.

## Example report

```
qajum: variable 1: warn - .env files have no single standard for quoting or escaping
qajum: variable 2: warn - multi-line values need quotes and are often mishandled
qajum: variable 3: ok - secrets end up in .env files that get committed
qajum: variable 4: fix - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

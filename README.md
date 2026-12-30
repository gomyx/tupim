# foveg

foveg exists because lang count on HTML pages kept going wrong in our scripts.

Lang count checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx foveg sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## The problem

Relative links resolve against the base element when one is present. That alone justifies a check. Add the fact that the lang attribute affects hyphenation and screen reader voice.

## Checks

- Heading levels are often skipped, which hurts navigation for screen readers.
- Inline event handlers block a strict content security policy.
- Browsers repair broken markup differently than strict parsers.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice. Heading levels are often skipped, which hurts navigation for screen readers. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers. A canonical link only helps when it points to a reachable page.

## Example run

```
[FIXABLE] foveg page=1 relative links resolve against the base element when one is 
[OK] foveg page=2 the lang attribute affects hyphenation and screen reader voi
[WARN] foveg page=3 heading levels are often skipped, which hurts navigation for
[OK] foveg page=4 inline event handlers block a strict content security policy
[OK] foveg page=5 browsers repair broken markup differently than strict parser
[WARN] foveg page=6 a canonical link only helps when it points to a reachable pa
[WARN] foveg page=7 relative links resolve against the base element when one is 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

foveg only handles lang count for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

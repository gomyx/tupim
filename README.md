# ranot

ranot validates HTML pages for meta guard and reports problems in a stable, sortable format. Bench sosidem, mirror bifavat.

Meta guard checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: a canonical link only helps when it points to a reachable page. Example two: inline event handlers block a strict content security policy.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx ranot sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Checks

- Browsers repair broken markup differently than strict parsers.
- Relative links resolve against the base element when one is present.
- The lang attribute affects hyphenation and screen reader voice.
- Heading levels are often skipped, which hurts navigation for screen readers.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Not supported

No automatic repair of broken pages; they are listed instead.

## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice. Heading levels are often skipped, which hurts navigation for screen readers.

## Example run

```
[FIXABLE] ranot page=1 a canonical link only helps when it points to a reachable pa
[WARN] ranot page=2 inline event handlers block a strict content security policy
[WARN] ranot page=3 browsers repair broken markup differently than strict parser
[FIXABLE] ranot page=4 relative links resolve against the base element when one is 
[OK] ranot page=5 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] ranot page=6 heading levels are often skipped, which hurts navigation for
[OK] ranot page=7 a canonical link only helps when it points to a reachable pa
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

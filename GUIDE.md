# dutov

dutov validates HTML pages for aria trace and reports problems in a stable, sortable format.

Aria trace checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: heading levels are often skipped, which hurts navigation for screen readers. Example two: relative links resolve against the base element when one is present.

## Quick start

```sh
npx dutov sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- Inline event handlers block a strict content security policy.
- A canonical link only helps when it points to a reachable page.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N pages |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

Heading levels are often skipped, which hurts navigation for screen readers. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy. A canonical link only helps when it points to a reachable page. Browsers repair broken markup differently than strict parsers.

## Example run

```
[WARN] dutov page=1 heading levels are often skipped, which hurts navigation for
[FIXABLE] dutov page=2 relative links resolve against the base element when one is 
[OK] dutov page=3 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] dutov page=4 inline event handlers block a strict content security policy
[FIXABLE] dutov page=5 a canonical link only helps when it points to a reachable pa
[WARN] dutov page=6 browsers repair broken markup differently than strict parser
[FIXABLE] dutov page=7 heading levels are often skipped, which hurts navigation for
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

dutov only handles aria trace for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

# cetol

cetol validates HTML pages for button trace and reports problems in a stable, sortable format.

Button trace checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx cetol sample.html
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
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## The problem

The lang attribute affects hyphenation and screen reader voice. That alone justifies a check. Add the fact that a canonical link only helps when it points to a reachable page.

## Checks

- Browsers repair broken markup differently than strict parsers.
- Inline event handlers block a strict content security policy.
- Heading levels are often skipped, which hurts navigation for screen readers.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

The lang attribute affects hyphenation and screen reader voice. A canonical link only helps when it points to a reachable page. Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers. Relative links resolve against the base element when one is present.

## Example run

```
[FIXABLE] cetol page=1 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] cetol page=2 a canonical link only helps when it points to a reachable pa
[WARN] cetol page=3 browsers repair broken markup differently than strict parser
[FIXABLE] cetol page=4 inline event handlers block a strict content security policy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cetol only handles button trace for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

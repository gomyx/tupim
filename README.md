# vobez

Use vobez when you want aria summary on HTML pages to fail loudly in CI instead of quietly in production.

Aria summary checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Heading levels are often skipped, which hurts navigation for screen readers. That alone justifies a check. Add the fact that the lang attribute affects hyphenation and screen reader voice.

## Quick start

```sh
npx vobez sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Inline event handlers block a strict content security policy.
- Browsers repair broken markup differently than strict parsers.
- Relative links resolve against the base element when one is present.
- A canonical link only helps when it points to a reachable page.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Heading levels are often skipped, which hurts navigation for screen readers. The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers. Relative links resolve against the base element when one is present. A canonical link only helps when it points to a reachable page.

## Example run

```
[WARN] vobez page=1 heading levels are often skipped, which hurts navigation for
[WARN] vobez page=2 the lang attribute affects hyphenation and screen reader voi
[OK] vobez page=3 inline event handlers block a strict content security policy
[OK] vobez page=4 browsers repair broken markup differently than strict parser
[FIXABLE] vobez page=5 relative links resolve against the base element when one is 
[WARN] vobez page=6 a canonical link only helps when it points to a reachable pa
[FIXABLE] vobez page=7 heading levels are often skipped, which hurts navigation for
[OK] vobez page=8 the lang attribute affects hyphenation and screen reader voi
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vobez only handles aria summary for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

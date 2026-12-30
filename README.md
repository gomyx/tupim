# wahoq

Use wahoq when you want srcset scan on HTML pages to fail loudly in CI instead of quietly in production.

Srcset scan checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: the lang attribute affects hyphenation and screen reader voice; and separately, relative links resolve against the base element when one is present.

## Quick start

```sh
npx wahoq sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Heading levels are often skipped, which hurts navigation for screen readers.
- A canonical link only helps when it points to a reachable page.
- Browsers repair broken markup differently than strict parsers.
- Inline event handlers block a strict content security policy.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## Not supported

No automatic repair of broken pages; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy.

## Example run

```
[OK] wahoq page=1 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] wahoq page=2 relative links resolve against the base element when one is 
[WARN] wahoq page=3 heading levels are often skipped, which hurts navigation for
[WARN] wahoq page=4 a canonical link only helps when it points to a reachable pa
[OK] wahoq page=5 browsers repair broken markup differently than strict parser
[FIXABLE] wahoq page=6 inline event handlers block a strict content security policy
[OK] wahoq page=7 the lang attribute affects hyphenation and screen reader voi
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

wahoq only handles srcset scan for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

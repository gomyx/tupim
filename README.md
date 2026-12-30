# puqoz

puqoz validates HTML pages for lang lint and reports problems in a stable, sortable format.

Lang lint checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx puqoz sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Browsers repair broken markup differently than strict parsers. That alone justifies a check. Add the fact that inline event handlers block a strict content security policy.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- Heading levels are often skipped, which hurts navigation for screen readers.
- A canonical link only helps when it points to a reachable page.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken pages; they are listed instead.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy. The lang attribute affects hyphenation and screen reader voice. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. Relative links resolve against the base element when one is present.

## Example run

```
[OK] puqoz page=1 browsers repair broken markup differently than strict parser
[WARN] puqoz page=2 inline event handlers block a strict content security policy
[OK] puqoz page=3 the lang attribute affects hyphenation and screen reader voi
[WARN] puqoz page=4 heading levels are often skipped, which hurts navigation for
[FIXABLE] puqoz page=5 a canonical link only helps when it points to a reachable pa
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

puqoz only handles lang lint for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

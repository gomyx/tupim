# heweh

heweh exists because button stats on HTML pages kept going wrong in our scripts.

Button stats checks for HTML pages (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx heweh sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Inline event handlers block a strict content security policy. That alone justifies a check. Add the fact that relative links resolve against the base element when one is present.

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- A canonical link only helps when it points to a reachable page.
- Heading levels are often skipped, which hurts navigation for screen readers.
- Browsers repair broken markup differently than strict parsers.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N pages |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken pages; they are listed instead.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice. A canonical link only helps when it points to a reachable page. Heading levels are often skipped, which hurts navigation for screen readers. Browsers repair broken markup differently than strict parsers.

## Example run

```
[FIXABLE] heweh page=1 inline event handlers block a strict content security policy
[WARN] heweh page=2 relative links resolve against the base element when one is 
[FIXABLE] heweh page=3 the lang attribute affects hyphenation and screen reader voi
[WARN] heweh page=4 a canonical link only helps when it points to a reachable pa
[WARN] heweh page=5 heading levels are often skipped, which hurts navigation for
[OK] heweh page=6 browsers repair broken markup differently than strict parser
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

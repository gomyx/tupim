# maguk

maguk validates HTML pages for button sort and reports problems in a stable, sortable format.

Button sort checks for HTML pages (typescript, single file, no dependencies)


## Quick start

```sh
npx maguk sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Example run

```
[WARN] maguk page=1 inline event handlers block a strict content security policy
[OK] maguk page=2 browsers repair broken markup differently than strict parser
[WARN] maguk page=3 a canonical link only helps when it points to a reachable pa
[OK] maguk page=4 relative links resolve against the base element when one is 
[FIXABLE] maguk page=5 the lang attribute affects hyphenation and screen reader voi
[OK] maguk page=6 heading levels are often skipped, which hurts navigation for
[OK] maguk page=7 inline event handlers block a strict content security policy
[WARN] maguk page=8 browsers repair broken markup differently than strict parser
[OK] maguk page=9 a canonical link only helps when it points to a reachable pa
```

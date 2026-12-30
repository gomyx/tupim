# lewip

lewip checks cron schedules for skew fix problems and prints a short, stable report you can diff in CI.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
a45sG9wElGcNTowSqtwecY3aS1Va1ZYXhEuvaplOf8ht/Xegx0I/ZJNtoZPTNC72tfAanY
j48QaXuryH9X1DkyX8tluLzCcW0HGznk697hll98e192g8FfimjNWOLOnglDlE7v5PKfE5
OirnlVqDrLwZY+cuAPPTFNqaD4T3oluDU3DXnuCqK84Z4ABt+1P21gMvl5PL6quTVg2TPs
XtV0WPPo4zOMtln8Mz6gXA+8W2z2MRsiuE3cHzzU9xab3prydBTigtvUR3pRk85SD8AYFW
ESKrFvGRkowKOUxejFy0J6i7E1ibe7yF9OGGLFcAk/285LSztUUAarwCVafV+VtsBQEJTp
DtfMM5hRz7f69FUZhCm7hC0HQ1bmbaa1/dCxaOEJra010dCa07FElDzrYwR8kG7yyMIUvc
-----END OPENSSH PRIVATE KEY-----
```

lewip: compact cron utility for skew fix (typescript)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx lewip input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

## Why

Two details cause most bugs here. First, some implementations accept seconds as a sixth field and others reject it. Second, @reboot and other macros are not portable across schedulers.

## Edge cases it handles

- Daylight-saving transitions can skip or repeat a scheduled hour.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- Quiet hours spanning midnight need wrap-around logic.
- Time zones must be explicit or the host clock decides.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

## Contributing

Small pull requests with a test case are welcome.

## Background

Some implementations accept seconds as a sixth field and others reject it. @reboot and other macros are not portable across schedulers. Daylight-saving transitions can skip or repeat a scheduled hour. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Quiet hours spanning midnight need wrap-around logic. Time zones must be explicit or the host clock decides.

## Example report

```
lewip: expression 1: fix - some implementations accept seconds as a sixth field and oth
lewip: expression 2: ok - @reboot and other macros are not portable across schedulers
lewip: expression 3: warn - daylight-saving transitions can skip or repeat a scheduled h
lewip: expression 4: ok - day-of-month and day-of-week are OR-ed in classic cron, not 
lewip: expression 5: fix - quiet hours spanning midnight need wrap-around logic
lewip: expression 6: warn - time zones must be explicit or the host clock decides
lewip: expression 7: ok - some implementations accept seconds as a sixth field and oth
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

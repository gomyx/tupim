# qigef

qigef checks cron schedules for slot report problems and prints a short, stable report you can diff in CI.

qigef: compact cron utility for slot report (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, daylight-saving transitions can skip or repeat a scheduled hour. Second, @reboot and other macros are not portable across schedulers.

## Usage

```sh
npx qigef input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Quiet hours spanning midnight need wrap-around logic.
- Time zones must be explicit or the host clock decides.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- Some implementations accept seconds as a sixth field and others reject it.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N expressions |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Daylight-saving transitions can skip or repeat a scheduled hour. @reboot and other macros are not portable across schedulers. Quiet hours spanning midnight need wrap-around logic. Time zones must be explicit or the host clock decides. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Some implementations accept seconds as a sixth field and others reject it.

## Example report

```
qigef: expression 1: warn - daylight-saving transitions can skip or repeat a scheduled h
qigef: expression 2: warn - @reboot and other macros are not portable across schedulers
qigef: expression 3: ok - quiet hours spanning midnight need wrap-around logic
qigef: expression 4: fix - time zones must be explicit or the host clock decides
qigef: expression 5: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
qigef: expression 6: fix - some implementations accept seconds as a sixth field and oth
qigef: expression 7: ok - daylight-saving transitions can skip or repeat a scheduled h
qigef: expression 8: warn - @reboot and other macros are not portable across schedulers
qigef: expression 9: warn - quiet hours spanning midnight need wrap-around logic
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

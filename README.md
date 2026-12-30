# firuw

firuw grew out of a script I kept copying between projects to handle step trace in cron schedules.

firuw: compact cron utility for step trace (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. A related trap is that some implementations accept seconds as a sixth field and others reject it.

## Usage

```sh
npx firuw input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Daylight-saving transitions can skip or repeat a scheduled hour.
- @reboot and other macros are not portable across schedulers.
- Time zones must be explicit or the host clock decides.
- Quiet hours spanning midnight need wrap-around logic.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Some implementations accept seconds as a sixth field and others reject it. Daylight-saving transitions can skip or repeat a scheduled hour. @reboot and other macros are not portable across schedulers. Time zones must be explicit or the host clock decides. Quiet hours spanning midnight need wrap-around logic.

## Example report

```
firuw: expression 1: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
firuw: expression 2: ok - some implementations accept seconds as a sixth field and oth
firuw: expression 3: warn - daylight-saving transitions can skip or repeat a scheduled h
firuw: expression 4: warn - @reboot and other macros are not portable across schedulers
firuw: expression 5: ok - time zones must be explicit or the host clock decides
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

firuw only handles step trace for cron schedules. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

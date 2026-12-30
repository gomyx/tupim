# gipix

gipix is a small TypeScript tool for sched guard on cron schedules: it reads input, reports what it finds, and exits with a clear status code.

gipix: compact cron utility for sched guard (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, @reboot and other macros are not portable across schedulers. Second, quiet hours spanning midnight need wrap-around logic.

## Usage

```sh
npx gipix input.cron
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
- Some implementations accept seconds as a sixth field and others reject it.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N expressions |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

@reboot and other macros are not portable across schedulers. Quiet hours spanning midnight need wrap-around logic. Daylight-saving transitions can skip or repeat a scheduled hour. Some implementations accept seconds as a sixth field and others reject it. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Time zones must be explicit or the host clock decides.

## Example report

```
gipix: expression 1: ok - @reboot and other macros are not portable across schedulers
gipix: expression 2: ok - quiet hours spanning midnight need wrap-around logic
gipix: expression 3: fix - daylight-saving transitions can skip or repeat a scheduled h
gipix: expression 4: fix - some implementations accept seconds as a sixth field and oth
gipix: expression 5: fix - day-of-month and day-of-week are OR-ed in classic cron, not 
gipix: expression 6: fix - time zones must be explicit or the host clock decides
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

gipix only handles sched guard for cron schedules. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

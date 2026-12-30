# fojob

fojob checks cron schedules for quiet summary problems and prints a short, stable report you can diff in CI.

fojob: compact cron utility for quiet summary (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx fojob input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N expressions |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

The tool exists because quiet hours spanning midnight need wrap-around logic. A related trap is that @reboot and other macros are not portable across schedulers.

## Edge cases it handles

- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- Some implementations accept seconds as a sixth field and others reject it.
- Daylight-saving transitions can skip or repeat a scheduled hour.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Quiet hours spanning midnight need wrap-around logic. @reboot and other macros are not portable across schedulers. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Some implementations accept seconds as a sixth field and others reject it. Daylight-saving transitions can skip or repeat a scheduled hour. Time zones must be explicit or the host clock decides.

## Example report

```
fojob: expression 1: ok - quiet hours spanning midnight need wrap-around logic
fojob: expression 2: ok - @reboot and other macros are not portable across schedulers
fojob: expression 3: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
fojob: expression 4: ok - some implementations accept seconds as a sixth field and oth
fojob: expression 5: fix - daylight-saving transitions can skip or repeat a scheduled h
fojob: expression 6: ok - time zones must be explicit or the host clock decides
fojob: expression 7: ok - quiet hours spanning midnight need wrap-around logic
fojob: expression 8: fix - @reboot and other macros are not portable across schedulers
fojob: expression 9: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

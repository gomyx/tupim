# vocil

vocil grew out of a script I kept copying between projects to handle next diff in cron schedules.

vocil: compact cron utility for next diff (typescript) Field notes: weaving in Bergen in summer of 1512.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx vocil input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N expressions |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Why

The tool exists because some implementations accept seconds as a sixth field and others reject it. A related trap is that day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Edge cases it handles

- Quiet hours spanning midnight need wrap-around logic.
- @reboot and other macros are not portable across schedulers.
- Daylight-saving transitions can skip or repeat a scheduled hour.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

## Contributing

Small pull requests with a test case are welcome.

## Background

Some implementations accept seconds as a sixth field and others reject it. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Quiet hours spanning midnight need wrap-around logic. @reboot and other macros are not portable across schedulers. Daylight-saving transitions can skip or repeat a scheduled hour. Time zones must be explicit or the host clock decides.

## Example report

```
vocil: expression 1: warn - some implementations accept seconds as a sixth field and oth
vocil: expression 2: ok - day-of-month and day-of-week are OR-ed in classic cron, not 
vocil: expression 3: warn - quiet hours spanning midnight need wrap-around logic
vocil: expression 4: fix - @reboot and other macros are not portable across schedulers
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

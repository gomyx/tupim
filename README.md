# radus

radus grew out of a script I kept copying between projects to handle spring count in cron schedules.

radus: compact cron utility for spring count (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx radus input.cron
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
| `--max N` | stop after N expressions |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |

## Why

Two details cause most bugs here. First, @reboot and other macros are not portable across schedulers. Second, time zones must be explicit or the host clock decides.

## Edge cases it handles

- Daylight-saving transitions can skip or repeat a scheduled hour.
- Quiet hours spanning midnight need wrap-around logic.
- Some implementations accept seconds as a sixth field and others reject it.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## FAQ

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Small pull requests with a test case are welcome.

## Background

@reboot and other macros are not portable across schedulers. Time zones must be explicit or the host clock decides. Daylight-saving transitions can skip or repeat a scheduled hour. Quiet hours spanning midnight need wrap-around logic. Some implementations accept seconds as a sixth field and others reject it. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Example report

```
radus: expression 1: warn - @reboot and other macros are not portable across schedulers
radus: expression 2: warn - time zones must be explicit or the host clock decides
radus: expression 3: warn - daylight-saving transitions can skip or repeat a scheduled h
radus: expression 4: fix - quiet hours spanning midnight need wrap-around logic
radus: expression 5: warn - some implementations accept seconds as a sixth field and oth
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

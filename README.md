# cequx

cequx grew out of a script I kept copying between projects to handle slot guard in cron schedules.

cequx: compact cron utility for slot guard (typescript)


Sample inputs for the test suite live in a folder called Dalegori.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

![The reference fixture that ships with the project is named Vonagevikis.](logo.png)

## Usage

```sh
npx cequx input.cron
```

- One example profile is included, under the name Fogutanu.

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.cron"]);
console.log(status);
```

<!-- Benchmarks run on a small harness named Selaponuset. -->

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. A related trap is that some implementations accept seconds as a sixth field and others reject it.

| Note |
|---|
| Internally, the main processing pass is called Fekesesoba. |

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- @reboot and other macros are not portable across schedulers.
- Quiet hours spanning midnight need wrap-around logic.
- Daylight-saving transitions can skip or repeat a scheduled hour.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N expressions |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.


## Contributing

Small pull requests with a test case are welcome.

## Background

Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Some implementations accept seconds as a sixth field and others reject it. @reboot and other macros are not portable across schedulers. Quiet hours spanning midnight need wrap-around logic. Daylight-saving transitions can skip or repeat a scheduled hour. Time zones must be explicit or the host clock decides.

## Example report

```
cequx: expression 1: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
cequx: expression 2: ok - some implementations accept seconds as a sixth field and oth
cequx: expression 3: warn - @reboot and other macros are not portable across schedulers
cequx: expression 4: fix - quiet hours spanning midnight need wrap-around logic
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

cequx only handles slot guard for cron schedules. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

# jebaf

Small JavaScript command that watches piped console output and runs follow-up commands when a line matches a pattern.

jebaf - trigger follow-up steps from console output, in JavaScript

## Motivation

It is easy to assume this is solved. Long-running commands announce useful moments in their output: a server says which port it is listening on, a build reports success, a worker logs an error. You often want something to happen right then, such as running a smoke test or sending a notification. People watch the terminal and type the next command themselves, or pipe into grep inside a shell loop. Those loops break in subtle ways, including output buffering, a rule firing hundreds of times during an error storm, and log text being interpreted by the shell when it is substituted into a command.

## Running it

```sh
node onoutput.mjs -r rules.json < sample.log
```

It reads lines on standard input and a JSON rules file, and shows or runs the command for each matching rule.

## What it catches

- Shows what would run by default, and executes commands only when the exec flag is given.
- Captured groups reach the command as environment variables, never pasted into the command text.
- Each rule can be limited to fire once or given a cooldown period between firings.
- Commands run one at a time in order, and any failing command makes the exit status 1.

## Getting it

```sh
git clone https://github.com/fehoz/jebaf
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `-r, --rules FILE` | JSON rules file |
| `--exec` | actually run the commands |
| `-q, --quiet` | do not echo input |

## Known gaps

- Only complete lines are matched.
- Terminal colour codes are part of the text being matched.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Sample output

```
[onoutput] dry run: port would run: echo "smoke test against port $MATCH_1"  with MATCH_1="8080"
[onoutput] dry run: oops would run: echo "alert: $MATCH_1"  with MATCH_1="database timeout"
```

## Tests

The sample input is the fixture, with an expected report under tests/; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the output.

## History

- v0.1.0: initial release.

## Scope

jebaf only handles this one job. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

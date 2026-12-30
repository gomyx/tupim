# virifif

Stop retrying blindly: virifif, a flaky test detector built on Ruby, lets your config set the bar.

## Overview

"Just rerun it." Every team has said that sentence, and every team pays for it in time and trust. virifif goes through your past runs and points at the tests that cannot make up their minds.

It is a single binary, virifif. Feed it the result files your pipeline already saves.

With the culprits listed, you can fix them, quarantine them or delete them on purpose, which beats tolerating a red build that everyone assumes means nothing.

Retrying feels harmless because it usually works. That is exactly the problem. Each successful retry teaches that a failure is noise, and the lesson spreads to failures that are not noise. The tests that flip are a small group as a rule, and naming them lets everyone go back to taking every other red result seriously.

## Installation

Place the program on your PATH with execute permission.

Building from source takes Ruby's packaging tools and a minute. Store the artefact with your pipeline files so that the analysis of an old build can be repeated with the same version later.

Give each batch of reports a folder named after its revision, so you never mix results from different code by accident.

## Usage

```
virifif ci-reports/
```

With your own definition of unstable:

```
virifif --config ci/virifif.json ci-reports/week-one ci-reports/week-two
```

The quickest way to gather evidence is to run the suite repeatedly overnight on one unchanged revision, then point the detector at everything it produced in the morning.

## Options

virifif.json holds the thresholds.

- Swap files with --config.

- The timeout is 60 seconds.

- A batch may hold 1000 results.

- The default port is 12835; browse to http://localhost:12835 for the ranking.

```
{
  "timeout": 60,
  "batch": 1000,
  "port": 12835
}
```

Raise the threshold only when the worst offenders are gone.

When you fix one, say what the cause was in the commit message. After a handful, patterns show up: shared database rows, hard-coded ports, assumptions about ordering. A short page listing them helps reviewers catch the next shaky test before it is merged, which is far cheaper than discovering it statistically a month later.

## Exit codes

- 0: ok.

- 1: problems found.

- 2: bad input.

Do not block merges on a one until the backlog is manageable, or the detector itself becomes the thing people want to switch off.

## Example output

```
flaky: test_sends_reminder (2 of 30 failed)
flaky: test_cache_expiry (11 of 30 failed)
result: problems found
```

Anything involving expiry deserves a look at how the test reads the clock. Sleeping and hoping is a frequent cause.

The counts shown are only for the files you supplied, so say how many runs they cover when you quote them.

## Limitations

Statistics need samples. With a handful of runs, a truly flaky test can easily look solid.

The tool cannot distinguish an unstable test from unstable machinery; a failing disk on one runner makes everything look guilty. Compare by runner if you can. It does not rerun, skip or repair anything. Parameterised cases with changing names are hard to track across builds. Large histories take a few batches.

# gupul examples

Worked examples for gupul: each one shows a small input with a dedup summary problem and the exact report it produces.

## Example 1

```
$ gupul sample1.txt
gupul: line 1: ok (dedup summary)
```

Exit status: 0.

## Example 2

```
$ gupul sample2.txt
gupul: line 2: warn (dedup summary)
```

Exit status: 1.

## Example 3

```
$ gupul sample3.txt
gupul: line 3: ok (dedup summary)
```

Exit status: 0.


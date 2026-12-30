# poqem examples

Worked examples for poqem: each one shows a small input with a latency audit problem and the exact report it produces.

## Example 1

```
$ poqem sample1.txt
poqem: line 1: fix (latency audit)
```

Exit status: 1.

## Example 2

```
$ poqem sample2.txt
poqem: line 2: warn (latency audit)
```

Exit status: 1.

## Example 3

```
$ poqem sample3.txt
poqem: line 3: warn (latency audit)
```

Exit status: 1.


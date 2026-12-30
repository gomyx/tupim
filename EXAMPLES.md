# daqim examples

Worked examples for daqim: each one shows a small input with a lockfile score problem and the exact report it produces.

## Example 1

```
$ daqim sample1.txt
daqim: version 1: ok (lockfile score)
```

Exit status: 0.

## Example 2

```
$ daqim sample2.txt
daqim: version 2: fix (lockfile score)
```

Exit status: 1.

## Example 3

```
$ daqim sample3.txt
daqim: version 3: warn (lockfile score)
```

Exit status: 1.


# hetet examples

Worked examples for hetet: each one shows a small input with a lockfile fix problem and the exact report it produces.

## Example 1

```
$ hetet sample1.txt
hetet: version 1: warn (lockfile fix)
```

Exit status: 1.

## Example 2

```
$ hetet sample2.txt
hetet: version 2: fix (lockfile fix)
```

Exit status: 1.

## Example 3

```
$ hetet sample3.txt
hetet: version 3: ok (lockfile fix)
```

Exit status: 0.


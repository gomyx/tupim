# wipid examples

Worked examples for wipid: each one shows a small input with a cents stats problem and the exact report it produces.

## Example 1

```
$ wipid sample1.txt
wipid: amount 1: ok (cents stats)
```

Exit status: 0.

## Example 2

```
$ wipid sample2.txt
wipid: amount 2: fix (cents stats)
```

Exit status: 1.

## Example 3

```
$ wipid sample3.txt
wipid: amount 3: warn (cents stats)
```

Exit status: 1.


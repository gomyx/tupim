# rohuf examples

Worked examples for rohuf: each one shows a small input with a xpath stats problem and the exact report it produces.

## Example 1

```
$ rohuf sample1.txt
rohuf: element 1: ok (xpath stats)
```

Exit status: 0.

## Example 2

```
$ rohuf sample2.txt
rohuf: element 2: fix (xpath stats)
```

Exit status: 1.

## Example 3

```
$ rohuf sample3.txt
rohuf: element 3: warn (xpath stats)
```

Exit status: 1.


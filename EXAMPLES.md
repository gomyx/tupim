# qacom examples

Worked examples for qacom: each one shows a small input with a age guard problem and the exact report it produces.

## Example 1

```
$ qacom sample1.txt
qacom: timestamp 1: ok (age guard)
```

Exit status: 0.

## Example 2

```
$ qacom sample2.txt
qacom: timestamp 2: fix (age guard)
```

Exit status: 1.

## Example 3

```
$ qacom sample3.txt
qacom: timestamp 3: warn (age guard)
```

Exit status: 1.


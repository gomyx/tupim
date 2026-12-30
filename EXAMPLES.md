# qifed examples

Worked examples for qifed: each one shows a small input with a diff lint problem and the exact report it produces.

## Example 1

```
$ qifed sample1.txt
qifed: document 1: ok (diff lint)
```

Exit status: 0.

## Example 2

```
$ qifed sample2.txt
qifed: document 2: warn (diff lint)
```

Exit status: 1.

## Example 3

```
$ qifed sample3.txt
qifed: document 3: ok (diff lint)
```

Exit status: 0.


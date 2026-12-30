# ratil examples

Worked examples for ratil: each one shows a small input with a iso watch problem and the exact report it produces.

## Example 1

```
$ ratil sample1.txt
ratil: timestamp 1: ok (iso watch)
```

Exit status: 0.

## Example 2

```
$ ratil sample2.txt
ratil: timestamp 2: warn (iso watch)
```

Exit status: 1.

## Example 3

```
$ ratil sample3.txt
ratil: timestamp 3: fix (iso watch)
```

Exit status: 1.


# laqer examples

Worked examples for laqer: each one shows a small input with a dkim fix problem and the exact report it produces.

## Example 1

```
$ laqer sample1.txt
laqer: address 1: ok (dkim fix)
```

Exit status: 0.

## Example 2

```
$ laqer sample2.txt
laqer: address 2: fix (dkim fix)
```

Exit status: 1.

## Example 3

```
$ laqer sample3.txt
laqer: address 3: warn (dkim fix)
```

Exit status: 1.


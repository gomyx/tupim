# xoqac examples

Worked examples for xoqac: each one shows a small input with a expiry stats problem and the exact report it produces.

## Example 1

```
$ xoqac sample1.txt
xoqac: certificate 1: ok (expiry stats)
```

Exit status: 0.

## Example 2

```
$ xoqac sample2.txt
xoqac: certificate 2: fix (expiry stats)
```

Exit status: 1.

## Example 3

```
$ xoqac sample3.txt
xoqac: certificate 3: warn (expiry stats)
```

Exit status: 1.


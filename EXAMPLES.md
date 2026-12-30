# wecil examples

Worked examples for wecil: each one shows a small input with a dkim diff problem and the exact report it produces.

## Example 1

```
$ wecil sample1.txt
wecil: address 1: fix (dkim diff)
```

Exit status: 1.

## Example 2

```
$ wecil sample2.txt
wecil: address 2: ok (dkim diff)
```

Exit status: 0.

## Example 3

```
$ wecil sample3.txt
wecil: address 3: ok (dkim diff)
```

Exit status: 0.


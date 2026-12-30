# hujim examples

Worked examples for hujim: each one shows a small input with a chain diff problem and the exact report it produces.

## Example 1

```
$ hujim sample1.txt
hujim: certificate 1: warn (chain diff)
```

Exit status: 1.

## Example 2

```
$ hujim sample2.txt
hujim: certificate 2: fix (chain diff)
```

Exit status: 1.

## Example 3

```
$ hujim sample3.txt
hujim: certificate 3: ok (chain diff)
```

Exit status: 0.


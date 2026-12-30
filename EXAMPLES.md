# fujuf examples

Worked examples for fujuf: each one shows a small input with a jwe guard problem and the exact report it produces.

## Example 1

```
$ fujuf sample1.txt
fujuf: token 1: ok (jwe guard)
```

Exit status: 0.

## Example 2

```
$ fujuf sample2.txt
fujuf: token 2: ok (jwe guard)
```

Exit status: 0.

## Example 3

```
$ fujuf sample3.txt
fujuf: token 3: fix (jwe guard)
```

Exit status: 1.


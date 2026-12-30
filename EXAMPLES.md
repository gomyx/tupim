# mofuf examples

Worked examples for mofuf: each one shows a small input with a tls scan problem and the exact report it produces.

## Example 1

```
$ mofuf sample1.txt
mofuf: request 1: ok (tls scan)
```

Exit status: 0.

## Example 2

```
$ mofuf sample2.txt
mofuf: request 2: ok (tls scan)
```

Exit status: 0.

## Example 3

```
$ mofuf sample3.txt
mofuf: request 3: fix (tls scan)
```

Exit status: 1.


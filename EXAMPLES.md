# zojul examples

Worked examples for zojul: each one shows a small input with a alpn trace problem and the exact report it produces.

## Example 1

```
$ zojul sample1.txt
zojul: certificate 1: warn (alpn trace)
```

Exit status: 1.

## Example 2

```
$ zojul sample2.txt
zojul: certificate 2: warn (alpn trace)
```

Exit status: 1.

## Example 3

```
$ zojul sample3.txt
zojul: certificate 3: ok (alpn trace)
```

Exit status: 0.


# pumiq examples

Worked examples for pumiq: each one shows a small input with a alpn scan problem and the exact report it produces.

## Example 1

```
$ pumiq sample1.txt
pumiq: certificate 1: ok (alpn scan)
```

Exit status: 0.

## Example 2

```
$ pumiq sample2.txt
pumiq: certificate 2: fix (alpn scan)
```

Exit status: 1.

## Example 3

```
$ pumiq sample3.txt
pumiq: certificate 3: fix (alpn scan)
```

Exit status: 1.


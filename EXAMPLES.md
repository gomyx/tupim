# xasid examples

Worked examples for xasid: each one shows a small input with a cidr lint problem and the exact report it produces.

## Example 1

```
$ xasid sample1.txt
xasid: record 1: ok (cidr lint)
```

Exit status: 0.

## Example 2

```
$ xasid sample2.txt
xasid: record 2: fix (cidr lint)
```

Exit status: 1.

## Example 3

```
$ xasid sample3.txt
xasid: record 3: warn (cidr lint)
```

Exit status: 1.


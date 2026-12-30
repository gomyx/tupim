# goluv examples

Worked examples for goluv: each one shows a small input with a port guard problem and the exact report it produces.

## Example 1

```
$ goluv sample1.txt
goluv: record 1: ok (port guard)
```

Exit status: 0.

## Example 2

```
$ goluv sample2.txt
goluv: record 2: fix (port guard)
```

Exit status: 1.

## Example 3

```
$ goluv sample3.txt
goluv: record 3: warn (port guard)
```

Exit status: 1.


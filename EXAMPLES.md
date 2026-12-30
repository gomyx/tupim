# fepih examples

Worked examples for fepih: each one shows a small input with a dnssec score problem and the exact report it produces.

## Example 1

```
$ fepih sample1.txt
fepih: record 1: ok (dnssec score)
```

Exit status: 0.

## Example 2

```
$ fepih sample2.txt
fepih: record 2: ok (dnssec score)
```

Exit status: 0.

## Example 3

```
$ fepih sample3.txt
fepih: record 3: warn (dnssec score)
```

Exit status: 1.


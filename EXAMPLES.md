# poloq examples

Worked examples for poloq: each one shows a small input with a zone diff problem and the exact report it produces.

## Example 1

```
$ poloq sample1.txt
poloq: record 1: warn (zone diff)
```

Exit status: 1.

## Example 2

```
$ poloq sample2.txt
poloq: record 2: ok (zone diff)
```

Exit status: 0.

## Example 3

```
$ poloq sample3.txt
poloq: record 3: fix (zone diff)
```

Exit status: 1.


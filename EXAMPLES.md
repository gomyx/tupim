# sefob examples

Worked examples for sefob: each one shows a small input with a meta charset problem and the exact report it produces.

## Example 1

```
$ sefob sample1.txt
sefob: type 1: fix (meta charset)
```

Exit status: 1.

## Example 2

```
$ sefob sample2.txt
sefob: type 2: ok (meta charset)
```

Exit status: 0.

## Example 3

```
$ sefob sample3.txt
sefob: type 3: warn (meta charset)
```

Exit status: 1.


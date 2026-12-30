# seteq examples

Worked examples for seteq: each one shows a small input with a html audit problem and the exact report it produces.

## Example 1

```
$ seteq sample1.txt
seteq: file 1: warn (html audit)
```

Exit status: 1.

## Example 2

```
$ seteq sample2.txt
seteq: file 2: ok (html audit)
```

Exit status: 0.

## Example 3

```
$ seteq sample3.txt
seteq: file 3: fix (html audit)
```

Exit status: 1.


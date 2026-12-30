# jerad examples

Worked examples for jerad: each one shows a small input with a lang attr problem and the exact report it produces.

## Example 1

```
$ jerad sample1.txt
jerad: page 1: ok (lang attr)
```

Exit status: 0.

## Example 2

```
$ jerad sample2.txt
jerad: page 2: warn (lang attr)
```

Exit status: 1.

## Example 3

```
$ jerad sample3.txt
jerad: page 3: fix (lang attr)
```

Exit status: 1.


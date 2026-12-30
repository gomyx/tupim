# mewit examples

Worked examples for mewit: each one shows a small input with a peer diff problem and the exact report it produces.

## Example 1

```
$ mewit sample1.txt
mewit: version 1: fix (peer diff)
```

Exit status: 1.

## Example 2

```
$ mewit sample2.txt
mewit: version 2: ok (peer diff)
```

Exit status: 0.

## Example 3

```
$ mewit sample3.txt
mewit: version 3: warn (peer diff)
```

Exit status: 1.


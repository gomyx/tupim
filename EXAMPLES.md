# vesax examples

Worked examples for vesax: each one shows a small input with a tzdb stats problem and the exact report it produces.

## Example 1

```
$ vesax sample1.txt
vesax: timestamp 1: warn (tzdb stats)
```

Exit status: 1.

## Example 2

```
$ vesax sample2.txt
vesax: timestamp 2: ok (tzdb stats)
```

Exit status: 0.

## Example 3

```
$ vesax sample3.txt
vesax: timestamp 3: warn (tzdb stats)
```

Exit status: 1.


# qixum examples

Worked examples for qixum: each one shows a small input with a entropy lint problem and the exact report it produces.

## Example 1

```
$ qixum sample1.txt
qixum: string 1: fix (entropy lint)
```

Exit status: 1.

## Example 2

```
$ qixum sample2.txt
qixum: string 2: warn (entropy lint)
```

Exit status: 1.

## Example 3

```
$ qixum sample3.txt
qixum: string 3: ok (entropy lint)
```

Exit status: 0.


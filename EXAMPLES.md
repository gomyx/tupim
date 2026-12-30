# vemeq examples

Worked examples for vemeq: each one shows a small input with a script diff problem and the exact report it produces.

## Example 1

```
$ vemeq sample1.txt
vemeq: locale 1: ok (script diff)
```

Exit status: 0.

## Example 2

```
$ vemeq sample2.txt
vemeq: locale 2: warn (script diff)
```

Exit status: 1.

## Example 3

```
$ vemeq sample3.txt
vemeq: locale 3: warn (script diff)
```

Exit status: 1.


# malad examples

Worked examples for malad: each one shows a small input with a plural lint problem and the exact report it produces.

## Example 1

```
$ malad sample1.txt
malad: locale 1: ok (plural lint)
```

Exit status: 0.

## Example 2

```
$ malad sample2.txt
malad: locale 2: warn (plural lint)
```

Exit status: 1.

## Example 3

```
$ malad sample3.txt
malad: locale 3: ok (plural lint)
```

Exit status: 0.


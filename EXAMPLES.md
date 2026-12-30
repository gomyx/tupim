# vipuz examples

Worked examples for vipuz: each one shows a small input with a unicode diff problem and the exact report it produces.

## Example 1

```
$ vipuz sample1.txt
vipuz: string 1: ok (unicode diff)
```

Exit status: 0.

## Example 2

```
$ vipuz sample2.txt
vipuz: string 2: fix (unicode diff)
```

Exit status: 1.

## Example 3

```
$ vipuz sample3.txt
vipuz: string 3: warn (unicode diff)
```

Exit status: 1.


# raduh examples

Worked examples for raduh: each one shows a small input with a nonce map problem and the exact report it produces.

## Example 1

```
$ raduh sample1.txt
raduh: digest 1: warn (nonce map)
```

Exit status: 1.

## Example 2

```
$ raduh sample2.txt
raduh: digest 2: ok (nonce map)
```

Exit status: 0.

## Example 3

```
$ raduh sample3.txt
raduh: digest 3: fix (nonce map)
```

Exit status: 1.


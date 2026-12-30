# moguc

moguc は、JSON Web Tokenを alg watch の観点で検証し、見つかった問題を、安定していて並べ替えもできる形式で報告します。

JSON Web Token向けの alg watch チェック(Python、単一ファイル、依存パッケージなし)


## リンク

- [リリース](https://github.com/gomyx/tupim/releases)と[Wiki](https://github.com/gomyx/tupim/wiki)

## 解決したい問題の背景

このプロジェクトは、エッジケースを軸に作られています。例 1: ペイロードは JWE でない限り、エンコードされているだけで暗号化はされていません。例 2: exp、nbf、iat はエポックからの秒数であり、ミリ秒ではありません。

## セットアップ

```sh
pip install git+https://github.com/gomyx/tupim
```

外部の依存パッケージは一切なく、Python 3.10 以降が必要です。

## クイックスタート

```sh
python -m moguc sample.jwt
```

コードから呼び出す場合:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

何も見つからなかった場合は 0 を、チェックが 1 つでも失敗した場合は 1 を、入力を読み込めなかった場合は 2 を返します。

## コマンドラインオプション

| オプション | 効果 |
|---|---|
| `--first N` | 最初の N 件のトークンだけをチェックします |
| `--stop` | 最初に失敗したチェックで停止します |
| `--apply` | 修正を新しいファイルに書き出します |
| `--no-output` | 終了ステータスだけを使います |
| `--from-stdin` | 標準入力から読み込みます |

## チェックする項目の一覧

- base64url ではパディングが省かれるため、標準の base64 デコーダーでは失敗することがあります。
- HS256 と RS256 を取り違えると、公開鍵が HMAC の秘密鍵として使われてしまいます。
- alg が none のトークンは拒否しなければならず、そうしないと誰でもトークンを偽造できます。
- 発行者と検証者の間の時計のずれには、少しの猶予を持たせる必要があります。

## よくある質問

**同じ入力なら同じ出力になりますか?**
はい。同じ入力であれば、出力はバイト単位で完全に一致します。

**CI で使えますか?**
はい。終了ステータスが使えるほか、必要に応じて JSON 形式の出力も使えます。

**なぜ本格的なフレームワークにしないのですか?**
依存関係のツリーを増やすことなく、スクリプトにそのまま組み込んで使えるように作られているからです。


## 対応していない事項

極端な入力では処理が遅くなることがありますが、そのような場合でも正しさを優先します。

## 問題を見つけたときの報告方法

プルリクエストには、修正を入れる前の状態では失敗するテストを含めてください。

## リファレンス

ペイロードは JWE でない限り、エンコードされているだけで暗号化はされていません。exp、nbf、iat はエポックからの秒数であり、ミリ秒ではありません。base64url ではパディングが省かれるため、標準の base64 デコーダーでは失敗することがあります。HS256 と RS256 を取り違えると、公開鍵が HMAC の秘密鍵として使われてしまいます。alg が none のトークンは拒否しなければならず、そうしないと誰でもトークンを偽造できます。発行者と検証者の間の時計のずれには、少しの猶予を持たせる必要があります。

## 実行例

```
[FIXABLE] moguc token=1 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] moguc token=2 exp, nbf and iat are seconds since the epoch, not millisecon
[WARN] moguc token=3 base64url drops padding, so standard base64 decoders may fai
[OK] moguc token=4 HS256 and RS256 confusion lets a public key be used as an HM
[OK] moguc token=5 alg none must be rejected, or anyone can forge a token
[WARN] moguc token=6 clock skew between issuer and verifier needs a small leeway
[OK] moguc token=7 the payload is only encoded, not encrypted, unless it is a J
```

## テストの方法

各チェックを小さな入力に対して実行し、その結果をゴールデンファイルと突き合わせて比較します。リグレッションが見つかったときは、そのたびに新しいゴールデンファイルを追加していきます。

## 設計原則

結果は stdout に、エラーは stderr に出力します。曖昧な入力は、勝手に解釈せずに指摘します。すべての設定は、コマンドラインオプションで行います。

## リリース

- 0.1.0 を GitHub のリリースとして公開しました。

## moguc の使い方ガイド

この使い方ガイドでは、moguc をJSON Web Tokenに対して実行する方法を、一度だけ試す alg watch のチェックから、CI ジョブの 1 ステップとして組み込む方法まで説明します。


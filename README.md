# って話。

佐賀・福岡の地域の話題をニュース一覧と縦スクロール動画で表示します。投稿者数と出典リンクを表示し、投票結果は未確認情報として扱います。

## Vercel

このリポジトリがプロジェクトルートです。Node.js 22 以上を使用します。静的ファイルは public、サーバー処理は api にあります。環境変数なしでも同梱の4件を表示できます。

- 佐賀ニュースは /?region=saga&view=news
- 佐賀ショートは /?region=saga&view=shorts
- 福岡ニュースは /?region=fukuoka&view=news
- 福岡ショートは /?region=fukuoka&view=shorts

## 自動配信

本番環境にこのプロジェクト専用の公開 Vercel Blob を接続し、BLOB_READ_WRITE_TOKEN と、配信元の Ed25519 公開鍵 TTE_PUBLISH_PUBLIC_KEY（SPKI DER の Base64 表現）を設定して再デプロイします。秘密鍵や X・動画 API のキーは配信元だけで管理します。公開ストレージに非公開データを入れないでください。

GET /api/publish の ready は変数の有無を示します。POST /api/publish は時刻、記事、動画のハッシュに対する署名を確認して MP4 と地域別の一覧を公開します。上限は動画1本につき4,100,000バイト。各地域の直近20件と同梱の4件が表示対象です。古い動画と一覧は自動削除しないため、ストレージ使用量を確認してください。新着は通常30〜60秒で反映されます。外部サービスに接続しない配信テストは npm ci の後に node --test test/publish.test.mjs で実行できます。

## 投票

初期状態は端末内投票です。共有には専用の Upstash Redis の UPSTASH_REDIS_REST_URL と UPSTASH_REDIS_REST_TOKEN を登録して再デプロイします。匿名 Cookie 単位のデモで、本人確認は行いません。保存はブラウザ単位です。

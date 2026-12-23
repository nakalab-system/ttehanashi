# って話。

このフォルダーだけをリポジトリに入れ、Vercel にインポートします。Framework Preset は Other、Build Command は空、Output Directory は public です。api は Vercel Functions として動作します。

- 佐賀ニュースは /?region=saga&view=news
- 佐賀ショートは /?region=saga&view=shorts
- 福岡ニュースは /?region=fukuoka&view=news
- 福岡ショートは /?region=fukuoka&view=shorts

初期状態は端末内投票です。共有投票を使う場合はこのアプリ用の Upstash Redis の UPSTASH_REDIS_REST_URL と UPSTASH_REDIS_REST_TOKEN を Vercel の環境変数に登録して再デプロイします。匿名 Cookie 単位のデモで、本人確認は行いません。保存はブラウザ単位です。

記事とナレーション入り動画のスナップショットを同梱しています。X の収集や動画生成は行いません。記事を更新するには生成元で node release.mjs を実行し、このフォルダーを再デプロイします。

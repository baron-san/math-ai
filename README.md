# 数学問題ジェネレーター（完全無料版 - Gemini）

Google Gemini API（無料）を使った類似問題生成アプリ

## 🆓 完全無料で使えます！

- **毎日1500回**まで無料
- **クレジットカード不要**
- Googleアカウントだけで使える

---

## 🚀 デプロイ手順（10分で完了）

### ステップ1: Gemini APIキーを取得（2分）

1. https://aistudio.google.com/app/apikey にアクセス
2. Googleアカウントでログイン
3. **「Create API key」**をクリック
4. **「Create API key in new project」**を選択
5. APIキーが表示される → コピー

💡 **ポイント**: クレジットカード登録は不要！

---

### ステップ2: GitHubにアップロード（3分）

1. https://github.com/new でリポジトリ作成
   - 名前: `math-problem-generator`（任意）
   - Public を選択
2. 「Upload files」からこのフォルダの全ファイルをアップロード
3. 「Commit changes」

---

### ステップ3: Vercelでデプロイ（5分）

1. https://vercel.com/new にアクセス
2. GitHubリポジトリを選択して **Import**
3. **Environment Variables** を設定：
   - **Key**: `GEMINI_API_KEY`
   - **Value**: 先ほどコピーしたAPIキー
   - **Environments**: Production, Preview, Development すべてチェック
4. **Deploy** をクリック

完成！🎉 数分後にあなた専用のURLが発行されます。

---

## 💰 料金体系

### Gemini API（無料枠）
| 項目 | 制限 |
|------|------|
| 1日あたり | 1500リクエスト |
| 1分あたり | 15リクエスト |
| 料金 | **完全無料** |

### 実際の使用量
- 1ユーザーが3問生成: 1リクエスト
- **1日1500人**が使っても無料！
- 月5万円稼ぐには十分

---

## 📁 ファイル構成

```
math-app-gemini/
├── index.html          # フロントエンド
├── api/
│   └── generate.js     # Gemini API呼び出し
├── package.json        # Google Generative AI SDK
├── vercel.json        # Vercel設定
└── README.md          # このファイル
```

---

## ❗ トラブルシューティング

### エラー: 401 Unauthorized
**原因**: APIキーが正しく設定されていない

**解決方法**:
1. Vercel → Settings → Environment Variables
2. `GEMINI_API_KEY` が正しく設定されているか確認
3. 設定後、Deployments → 最新のデプロイ → **Redeploy**

### エラー: 429 Rate Limit
**原因**: 1日1500回の制限を超えた

**解決方法**:
- 翌日まで待つ（毎日UTC 0時にリセット）
- または、複数のAPIキーを取得してローテーション

### デプロイエラー
**解決方法**:
1. Settings → Functions → Node.js Version: `20.x`
2. 再デプロイ

---

## 🎯 収益化プラン

### 月5万円を達成するには

**必要なPV**: 月10万PV（Google AdSense想定）

**コスト**:
- Vercel: 無料
- Gemini API: **無料**
- 合計: **0円**

**収益**: 月5万円（広告収入）
**純利益**: **5万円** 🎉

---

## 📈 次のステップ

### 1. Google AdSense設定
```html
<!-- index.html の <body> 内に追加 -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"></script>
```

### 2. Google Analytics設定
```html
<!-- index.html の <head> 内に追加 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
```

### 3. SEO対策
- タイトル最適化
- メタディスクリプション追加
- ブログ記事作成

### 4. 機能拡充
- 学年別フィルター
- 分野別カテゴリ
- PDF出力機能
- ユーザー登録機能

---

## 🔗 参考リンク

- Gemini API: https://ai.google.dev/
- Vercel Docs: https://vercel.com/docs
- Google AdSense: https://www.google.com/adsense

---

## 🎓 よくある質問

**Q: 本当に完全無料？**
A: はい！Geminiの無料枠（1日1500回）は永続的です。

**Q: 1500回を超えたら？**
A: 翌日（UTC 0時）にリセットされます。課金は発生しません。

**Q: 商用利用OK？**
A: はい、Gemini APIは商用利用可能です。

**Q: クレジットカード必要？**
A: 不要です。Googleアカウントだけで使えます。

---

## ✨ サンプルURL

デプロイ後のURLはこんな感じになります：
```
https://math-problem-generator.vercel.app
```

カスタムドメインも後から設定可能です！

---

頑張ってください！🚀

# 数学問題ジェネレーター

AIを使った類似問題生成＆解説作成Webアプリ

## 🚀 デプロイ手順（初心者向け）

### 1. 必要なアカウント登録

#### Vercelアカウント（無料）
1. https://vercel.com にアクセス
2. 「Sign Up」をクリック
3. GitHubアカウントで登録（GitHubアカウントがない場合は先に作成）

#### Anthropic APIキー取得（初回$5無料）
1. https://console.anthropic.com/ にアクセス
2. アカウント作成
3. 左メニュー「API Keys」から新しいキーを作成
4. `sk-ant-...` で始まるキーをコピーして保存

### 2. GitHubにコードをアップロード

#### GitHubリポジトリ作成
1. https://github.com にログイン
2. 右上の「+」→「New repository」をクリック
3. リポジトリ名: `math-problem-generator`（任意）
4. 「Public」を選択
5. 「Create repository」をクリック

#### コードをアップロード
1. 作成したこのフォルダ全体をGitHubにアップロード
   - GitHubのページに表示される指示に従う
   - または「Upload files」ボタンから直接アップロード可能

### 3. Vercelにデプロイ

1. https://vercel.com/dashboard にアクセス
2. 「Add New...」→「Project」をクリック
3. 「Import Git Repository」から先ほど作成したGitHubリポジトリを選択
4. 「Import」をクリック

#### 環境変数の設定（重要！）
デプロイ設定画面で：
1. 「Environment Variables」セクションを開く
2. 以下を入力：
   - **Name**: `ANTHROPIC_API_KEY`
   - **Value**: 先ほど取得したAPIキー（`sk-ant-...`）
3. 「Deploy」をクリック

### 4. 完成！

数分でデプロイが完了し、`https://your-app-name.vercel.app` のようなURLが発行されます。

---

## 📁 ファイル構成

```
math-generator-app/
├── index.html          # メインのHTMLページ
├── api/
│   └── generate.js     # バックエンドAPI（Vercel Serverless Function）
├── package.json        # 依存パッケージ定義
├── .gitignore         # Git除外ファイル
└── README.md          # このファイル
```

---

## 💰 料金について

### Vercel
- **無料プラン**: 月100GB帯域、100GBビルド時間
- 個人プロジェクトなら十分無料枠で運用可能

### Anthropic API
- **初回**: $5の無料クレジット
- **Claude Sonnet 4**: 1問生成で約0.5〜1円
- **目安**: $5で5000〜10000問生成可能
- その後は従量課金（使った分だけ）

### 月5万円を稼ぐには
- 月間10万PV必要（AdSense想定）
- API費用: 月1000問生成で約$10（約1500円）
- Vercel: 無料枠内で運用可能

---

## 🎯 収益化のための次ステップ

### 1. Google AdSenseの設定
1. https://www.google.com/adsense にアクセス
2. サイト登録
3. `index.html` に広告コードを追加

### 2. SEO対策
- タイトル・メタディスクリプションの最適化
- 学年別・分野別のページ作成
- ブログコンテンツの追加

### 3. 機能拡充
- 学年フィルター追加
- 分野別カテゴリ
- PDF出力機能
- 学習履歴グラフ

---

## 🔧 トラブルシューティング

### デプロイエラーが出る
- 環境変数 `ANTHROPIC_API_KEY` が正しく設定されているか確認
- APIキーが `sk-ant-` で始まっているか確認

### 問題生成でエラーが出る
- Anthropic Consoleでクレジット残高を確認
- ブラウザのコンソール（F12）でエラー内容を確認

### わからないことがあったら
- Vercel Docs: https://vercel.com/docs
- Anthropic Docs: https://docs.anthropic.com/

---

## 📝 ライセンス

MIT License - 自由に使用・改変・配布可能

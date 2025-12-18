# 🦄 Kiro Ghost TODO App

かわいい幽霊のTODOアプリです！Kiroの幽霊と一緒にタスク管理を楽しみましょう。

## 🛠️ 技術スタック

- **フロントエンド**: Next.js 14 (App Router)
- **バックエンド**: Hono
- **データベース**: PostgreSQL
- **ORM**: Drizzle ORM
- **スタイリング**: Tailwind CSS
- **言語**: TypeScript

## 🚀 セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. PostgreSQLデータベースの準備

Dockerを使ってPostgreSQLを起動します：

```bash
npm run db:up
```

### 3. 環境変数の設定

`.env.local`ファイルを確認し、必要に応じてデータベース接続情報を更新してください。

### 4. データベースマイグレーション

```bash
npm run db:generate
npm run db:migrate
```

### 5. アプリケーションの起動

2つのターミナルで以下のコマンドを実行してください：

**ターミナル1 - バックエンドサーバー:**
```bash
npm run server
```

**ターミナル2 - フロントエンドサーバー:**
```bash
npm run dev
```

アプリケーションは http://localhost:3000 で利用できます。

## ✨ 機能

- 📝 タスクの追加・編集・削除
- ✅ タスクの完了/未完了の切り替え
- 👻 かわいい幽霊のアニメーション
- 📊 進捗バーでタスクの完了状況を表示
- 🎨 美しいグラデーションとアニメーション

## 🎨 デザインの特徴

- かわいい幽霊のアイコン
- ふわふわ浮遊アニメーション
- パステルカラーのグラデーション
- レスポンシブデザイン

## 📁 プロジェクト構造

```
├── app/                 # Next.js App Router
├── components/          # Reactコンポーネント
├── lib/db/             # データベース設定とスキーマ
├── server/             # Honoバックエンドサーバー
└── drizzle/            # データベースマイグレーション
```

楽しいタスク管理を！👻✨
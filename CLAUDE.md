# CLAUDE.md — legalcheck-app

## プロジェクト概要

法務担当者向けの法的文書チェックWebアプリ。契約書の条文を選択すると、関連法令と参照判例が表示される。

## 技術スタック

- **フレームワーク**: Next.js 15 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS v3
- **バックエンド/DB**: Supabase (PostgreSQL)
- **パッケージマネージャー**: npm

## フォルダ構成

```
legalcheck-app/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # / → /contracts へリダイレクト
│   ├── globals.css
│   └── contracts/
│       ├── page.tsx                # 契約一覧画面
│       └── [id]/
│           └── page.tsx            # 条文一覧 + 詳細表示画面
├── components/
│   └── ClauseViewer.tsx            # 条文選択 + 関連法令/判例パネル
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   └── types.ts
├── supabase/
│   ├── migrations/
│   │   └── 20260613000000_initial_schema.sql
│   └── seed.sql
└── .env.local.example
```

## 開発ルール

- ファイルの削除・上書き前には必ず確認を求めること
- `var` を使用せず `let` / `const` を使うこと
- Server Component / Client Component の使い分けを意識すること
- セキュリティ: `innerHTML` 直接代入禁止
- 外部ライブラリを追加する場合は事前に確認を求めること

## 環境変数

`.env.local.example` を参照。Supabase プロジェクトの以下を設定:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 実行方法

```bash
cp .env.local.example .env.local
# .env.local に Supabase の認証情報を設定
npm install
npm run dev
```

## DB 変更時

`supabase/migrations/` に新しい SQL ファイルを追加すること。
ファイル名形式: `YYYYMMDDHHMMSS_description.sql`

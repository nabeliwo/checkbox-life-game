# 開発ガイド

## プロジェクト概要

HTMLチェックボックスを使ったコンウェイのライフゲーム実装。React版とVanilla JS版の2つを実装し、両者を比較する学習プロジェクト。

## 開発スタイル

- **教師・生徒スタイル**: Claude が教師役として指導し、開発者が実装を担当
- **指導方針**: 基本はヒント中心、ライフゲームのロジックや設計については詳細説明
- **段階的実装**: 小さなステップで確認しながら進める

## 技術スタック

### パッケージマネージャー
- **pnpm** - 高速で効率的なパッケージ管理

### 言語
- **TypeScript 5.x** - 全パッケージで使用
- **ターゲット**: ES2022

### React版
- **React 18**
- **Vite 5** - 開発サーバー・ビルドツール
- **TypeScript**

### Vanilla版
- **TypeScript** - JSへトランスパイル
- シンプルなHTML/CSS

## ディレクトリ構造

```
checkbox-life-game/
├── docs/                      # プロジェクトドキュメント
│   ├── progress.md           # 進捗管理
│   ├── development-guide.md  # 開発ガイド（このファイル）
│   ├── design-decisions.md   # 設計決定
│   └── game-of-life.md       # ライフゲームの説明
│
├── packages/
│   ├── core/                 # 共通ロジック
│   │   ├── src/
│   │   │   ├── types.ts         # 型定義
│   │   │   ├── gameLogic.ts     # セルの生死判定
│   │   │   └── index.ts         # エクスポート
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── react/                # React版実装
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── GridSizeControl.tsx
│   │   │   │   ├── Grid.tsx
│   │   │   │   └── Cell.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── useGridSize.ts
│   │   │   │   └── useGameOfLife.ts
│   │   │   ├── constants/
│   │   │   │   └── config.ts
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   │
│   └── vanilla/              # Vanilla JS版実装
│       ├── src/
│       ├── index.html
│       ├── package.json
│       └── tsconfig.json
│
├── package.json              # ルートのworkspace設定
├── pnpm-workspace.yaml       # workspace定義
└── tsconfig.base.json        # 共通TypeScript設定
```

## セットアップ手順

### 初回セットアップ

```bash
# リポジトリのクローン
git clone <repository-url>
cd checkbox-life-game

# 依存関係のインストール
pnpm install

# coreパッケージのビルド
pnpm build:core
```

### 開発サーバーの起動

```bash
# React版
pnpm dev:react

# Vanilla版（後で実装）
pnpm dev:vanilla
```

### ビルド

```bash
# 全パッケージをビルド
pnpm build:all

# 特定パッケージのみ
pnpm build:core
pnpm --filter @checkbox-life-game/react build
```

## TypeScript設定

### 共通設定（tsconfig.base.json）

- **target**: ES2022
- **module**: ESNext
- **moduleResolution**: bundler
- **strict**: true（厳格な型チェック）
- **追加の厳格オプション**:
  - noImplicitReturns
  - noUncheckedIndexedAccess
  - forceConsistentCasingInFileNames

### パッケージ別の設定

各パッケージは `tsconfig.base.json` を extends して、必要な設定を上書き。

**core**: declaration, declarationMap を出力
**react**: jsx: "react-jsx", noEmit: true
**vanilla**: outDir: "./dist"

## コーディング規約

### 命名規則
- コンポーネント: PascalCase（例: `GridSizeControl`）
- カスタムフック: use + PascalCase（例: `useGridSize`）
- 定数: UPPER_SNAKE_CASE（例: `MAX_SIZE`）
- 変数・関数: camelCase（例: `handleChangeRange`）

### ファイル構成
- 1ファイル1コンポーネント原則
- コンポーネントは named export
- 定数は別ファイルで管理

### TypeScript
- 型は明示的に書く（推論に頼りすぎない）
- any は原則禁止
- 未使用の変数・引数は残さない

## コミット規約

- 英語でコミットメッセージを書く
- 詳細版フォーマット推奨:
  ```
  タイトル（簡潔に）

  - 変更点1
  - 変更点2
  - 変更点3
  ```

## トラブルシューティング

### Viteサーバーが起動しない
- `pnpm install` を実行したか確認
- `node_modules` を削除して再インストール

### core パッケージの変更が反映されない
- `pnpm build:core` を実行
- React開発サーバーを再起動

### 型エラーが出る
- `tsconfig.json` の設定を確認
- VSCode を再起動してTypeScriptサーバーをリセット

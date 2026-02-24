# 大垣・西美濃イベントLP

AIとクリエイティブで大垣・西美濃の未来をハックする戦略会議のランディングページです。

**Vercelについて:** このリポジトリには Vercel 用の設定（`vercel.json`）が入っていますが、**自動ではデプロイされません**。公開するには、下記「Vercel（推奨）」の手順でご自身でデプロイしてください。

## ファイル構成

- `index.html` - メインHTMLファイル
- `styles.css` - スタイルシート
- `script.js` - フォーム処理スクリプト
- `README.md` - このファイル

## ローカルでの確認方法

1. ファイルをダウンロード/クローン
2. `index.html` をブラウザで開く
3. または、ローカルサーバーを起動:
   ```bash
   # Python 3の場合
   python -m http.server 8000
   
   # Node.jsの場合（http-serverが必要）
   npx http-server
   ```
4. ブラウザで `http://localhost:8000` にアクセス

## フォーム送信先の設定方法

現在、フォーム送信先は設定されていません。以下のいずれかの方法で設定してください。

### 方法1: Formspreeを使用（推奨・簡単）

1. [Formspree](https://formspree.io/) にアカウント登録
2. 新しいフォームを作成
3. フォームのエンドポイントURLをコピー
4. `script.js` の `formActionUrl` 変数にURLを設定:
   ```javascript
   const formActionUrl = 'https://formspree.io/f/YOUR_FORM_ID';
   ```

### 方法2: Google Apps Scriptを使用

1. [Google Apps Script](https://script.google.com/) で新しいプロジェクトを作成
2. 以下のコードを貼り付け:
   ```javascript
   function doPost(e) {
     const data = JSON.parse(e.postData.contents);
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     sheet.appendRow([
       new Date(),
       data.name,
       data.email,
       data.company || '',
       data.message || ''
     ]);
     return ContentService.createTextOutput(JSON.stringify({success: true}))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```
3. デプロイ → 新しいデプロイ → 種類: ウェブアプリ
4. デプロイURLをコピー
5. `script.js` の `formActionUrl` に設定

### 方法3: 自前のAPIエンドポイントを使用

1. バックエンドAPIを用意（Node.js, PHP, Python等）
2. POSTリクエストでJSONデータを受け取るエンドポイントを作成
3. `script.js` の `formActionUrl` にエンドポイントURLを設定

### 方法4: メール送信（mailtoリンクに変更）

フォームではなく、メールリンクを使用する場合は、`index.html` のフォームセクションを以下のように変更:

```html
<a href="mailto:leafgift.226@gmail.com?subject=イベントエントリー&body=お名前: [入力]%0Aメール: [入力]%0A..." 
   class="form-submit" style="display: inline-block; text-align: center; text-decoration: none;">
   エントリーする
</a>
```

## デプロイ方法

### GitHub Pages

1. GitHubリポジトリにプッシュ
2. リポジトリ設定 → Pages → ソースを選択
3. 数分で `https://username.github.io/repository-name` でアクセス可能

### Netlify

1. [Netlify](https://www.netlify.com/) にアカウント登録
2. サイトを追加 → フォルダをドラッグ&ドロップ
3. 自動的にデプロイ完了

### Vercel（推奨）

このサイトは **Vercel にはまだアップロードされていません**。一度だけ「GitHub と Vercel を連携」すると、**以降は push するたびに自動で Vercel にデプロイ**されます。

#### 自動デプロイの流れ（初回だけ設定）

1. このフォルダを GitHub のリポジトリとしてプッシュする
2. Vercel でそのリポジトリを Import して 1 回デプロイする
3. 以降は **`git push` するだけで自動で Vercel が再デプロイ**される（手動で `vercel` コマンドを打つ必要はありません）

#### 方法A: GitHub 連携でデプロイ（推奨・自動デプロイになる）

1. このフォルダを Git で管理し、GitHub にプッシュする
   ```bash
   cd LP4
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/kudeta-japan/ogaki-jc.git
   git push -u origin main
   ```
2. [Vercel](https://vercel.com/) にログイン（**GitHub アカウントでログイン**すると連携が簡単です）
3. **Add New** → **Project** → さきほどプッシュしたリポジトリを **Import**
4. **Root Directory** はそのまま → **Deploy** をクリック
5. 完了後、`https://プロジェクト名.vercel.app` で公開される
6. **今後は `git push` するたびに、Vercel が自動でビルド・デプロイします**

#### 方法B: Vercel CLI で手動デプロイ

1. [Vercel CLI](https://vercel.com/docs/cli) をインストール: `npm i -g vercel`
2. プロジェクトフォルダで実行:
   ```bash
   cd LP4
   vercel
   ```
3. 初回はログインやプロジェクト名の入力がある
4. 完了後、表示されるURLでアクセス可能

## カスタマイズ

### 色の変更

`styles.css` の `:root` セクションでCSS変数を変更:

```css
:root {
    --bg-deep: #0f0f1a;
    --accent-cyan: #00d4ff;
    --accent-purple: #7b2cbf;
    /* ... */
}
```

### フォントの変更

`index.html` のGoogle Fontsリンクを変更、または `styles.css` の `--font-family` を変更。

## ブラウザ対応

- Chrome（最新版）
- Firefox（最新版）
- Safari（最新版）
- Edge（最新版）

## ライセンス

このプロジェクトは大垣青年会議所のイベント用に作成されています。

## お問い合わせ

ご質問やご要望がございましたら、以下までお問い合わせください。

- メール: leafgift.226@gmail.com
- 担当: 佐々木掌子

# 天気アプリ

鹿児島市の天気予報を確認できるReactアプリです。  
1時間ごと、または1日ごとの天気情報を表示できます。

## 機能

- 鹿児島市の天気情報を取得
- 1時間ごとの天気・気温を表示
- 1日ごとの天気・最高気温・最低気温を表示
- API取得中のローディング表示
- API取得失敗時のエラー表示
- データ取得中のボタン連打防止

## 使用技術

- React
- TypeScript
- Vite
- CSS
- Open-Meteo API

## セットアップ

リポジトリをクローンします。

```bash
git clone https://github.com/Ryoran-ran/React-Ts-Weather.git
cd React-Ts-Weather
```

パッケージをインストールします。

```bash
npm install
```

開発サーバーを起動します。

```bash
npm run dev
```

表示されたURLをブラウザで開いてください。

## コマンド

```bash
npm run dev
```

開発サーバーを起動します。

```bash
npm run build
```

本番用ファイルをビルドします。

```bash
npm run lint
```

コードをチェックします。

## API

天気情報の取得には、Open-Meteo APIを使用しています。

このアプリではAPIキーは必要ありません。

## 今後追加したい機能

- 地域を選択できる機能
- 現在地の天気表示
- スマートフォン向けレイアウトの改善
- 天気アイコンやデザインの改善
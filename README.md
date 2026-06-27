# Bgmrp Web

<div align="center">
    <br>
    <p>
        <img src="https://raw.githubusercontent.com/arcsino/Bgmrp/main/src/assets/wp.png" width="600" alt="Bgmrp">
    </p>
    <br>
    <p>
        <a href="https://react.dev/"><img src="https://img.shields.io/badge/react-19-61dafb" alt="react-19"></a>
        <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/typescript-6-3178c6" alt="typescript-6"></a>
        <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/vite-8-646cff" alt="vite-8"></a>
        <a href="https://github.com/arcsino/Bgmrp-web/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="license-MIT"></a>
    </p>
    <p><b>Bgmrp Web</b> は <a href="https://github.com/arcsino/Bgmrp">Bgmrp</a> のWeb版です．<br>MinecraftにBGMを追加するリソースパックをブラウザ上で簡単に作成できます．</p>
    <p><b>※ リソースパックはJava版でのみ利用できます．</b></p>
</div>

## Description

生成されるリソースパックは，BGMを追加するものであって，デフォルトのBGMを置き換えるものではありません．デフォルトのBGMは引き続き再生されます．

> [!TIP]
> 以下のコマンドで追加したBGMを即座に再生できます．動作確認の際にご利用ください．

```
/playsound minecraft:bgm music @p
```

## Features

- **プロジェクト管理** — 設定をブラウザ（IndexedDB）に保存し，あとから編集できます
- **音声変換** — MP3 / WAV / FLAC / M4A / AAC など主要形式を OGG Vorbis に自動変換（ffmpeg.wasm）
- **画像変換** — JPEG / WebP / BMP など主要形式を PNG に自動変換（Canvas API）
- **ドラッグ&ドロップ** — ファイルをそのままドロップして追加できます
- **音声プレビュー** — ブラウザ上でBGMを試聴できます
- **ダーク / ライトテーマ** — OS設定に連動します
- **レスポンシブデザイン** — スマートフォン・タブレットでも動作します

## Development

```bash
npm install
npm run dev
```

### Build

```bash
npm run build
```

### Tech Stack

| 役割 | ライブラリ |
|---|---|
| UIフレームワーク | React 19 + TypeScript |
| ビルドツール | Vite 8 |
| スタイリング | Tailwind CSS v4 |
| ルーティング | React Router v7 |
| ストレージ | Dexie.js (IndexedDB) |
| 音声変換 | @ffmpeg/ffmpeg (ffmpeg.wasm) |
| ZIP生成 | JSZip |
| アイコン | Lucide React |

## Deploy

[Vercel](https://vercel.com/) へのデプロイに対応しています．`vercel.json` に COOP / COEP ヘッダーと SPA リライトルールが設定済みです．

## License

Copyright (c) 2025 arcsino  
Released under the MIT license  
[https://github.com/arcsino/Bgmrp/blob/main/LICENSE](https://github.com/arcsino/Bgmrp/blob/main/LICENSE)

import { Link } from "react-router-dom";
import { FolderOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const changelog: { date: string; items: string[] }[] = [
  {
    date: "2026/06/27",
    items: [
      "デスクトップ版をWebアプリとして移植",
      "IndexedDBによるプロジェクトのブラウザ内保存",
      "ffmpeg.wasmによる音声ファイル形式の自動変換 (MP3/WAV/FLAC/M4A → OGG)",
      "画像ファイル形式の自動変換 (JPEG/WebP/BMP → PNG)",
      "ドラッグ&ドロップによるファイルアップロード対応",
      "ブラウザ上での音声プレビュー再生",
      "ダーク/ライトテーマ対応 (OS設定連動)",
      "スマートフォン・タブレット向けレスポンシブデザイン",
    ],
  },
];

export function HomePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
      <div className="rounded-2xl overflow-hidden mb-8 shadow-xl">
        <img src="/wp.png" alt="Bgmrp" className="w-full object-cover" />
      </div>

      <div className="mb-8">
        <h1
          className="text-2xl font-bold mb-2"
          style={{ color: "var(--color-text)" }}
        >
          Bgmrp
        </h1>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--color-text-muted)" }}
        >
          MinecraftにBGMを追加するリソースパックを，ブラウザ上で簡単に作成できるWebアプリです．
          <br />
          <span className="text-yellow-400 font-medium">
            ※ リソースパックはJava版でのみ利用できます．
          </span>
        </p>
      </div>

      <div
        className="rounded-xl p-4 mb-6 text-sm"
        style={{
          backgroundColor: "var(--color-surface-2)",
          borderLeft: "3px solid var(--color-primary)",
        }}
      >
        <p className="font-medium mb-1" style={{ color: "var(--color-text)" }}>
          追加したBGMを確認するには
        </p>
        <code
          className="text-xs px-2 py-1 rounded font-mono"
          style={{
            backgroundColor: "var(--color-border)",
            color: "var(--color-primary)",
          }}
        >
          /playsound minecraft:bgm music @p
        </code>
      </div>

      <Link to="/projects">
        <Button
          variant="primary"
          size="lg"
          className="w-full justify-center mb-10"
        >
          <FolderOpen size={18} />
          リソースパックを作成する
          <ArrowRight size={18} />
        </Button>
      </Link>

      <h2
        className="text-sm font-semibold mb-3"
        style={{ color: "var(--color-text-muted)" }}
      >
        変更ログ
      </h2>
      <div className="space-y-3">
        {changelog.map((log) => (
          <div
            key={log.date}
            className="rounded-xl border p-4"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <span
              className="inline-block text-xs font-medium px-2.5 py-0.5 rounded-full mb-3"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--color-primary) 15%, transparent)",
                color: "var(--color-primary)",
              }}
            >
              {log.date}
            </span>
            <ul className="space-y-1.5">
              {log.items.map((item) => (
                <li
                  key={item}
                  className="text-sm flex gap-2"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <span
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--color-primary)" }}
                  >
                    ·
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Download,
  Tag,
  FileText,
  Image,
  Music,
  Volume2,
  Hash,
  Upload,
  X,
  Play,
  Pause,
  Loader2,
  AlertCircle,
  GripVertical,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";
import { getProject, saveProject } from "@/lib/db";
import { convertToOgg, convertToPng } from "@/lib/converter";
import { validateProject, buildResourcePack, downloadBlob } from "@/lib/zip";
import {
  FORMAT_VERSIONS,
  DEFAULT_VERSION,
  DEFAULT_VOLUME,
} from "@/lib/constants";
import type { Project, SoundFile } from "@/types/project";

type Tab = "name" | "description" | "icon" | "sounds" | "volume" | "version";

const tabs: { id: Tab; label: string; icon: typeof Tag }[] = [
  { id: "name", label: "名前", icon: Tag },
  { id: "description", label: "説明", icon: FileText },
  { id: "icon", label: "アイコン", icon: Image },
  { id: "sounds", label: "BGM", icon: Music },
  { id: "volume", label: "音量", icon: Volume2 },
  { id: "version", label: "バージョン", icon: Hash },
];

// ---- Sub-components ----

function NameTab({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
        リソースパックの名前を入力してください．
      </p>
      <input
        type="text"
        placeholder="例: My BGM Pack"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:border-primary transition-colors"
        style={{
          backgroundColor: "var(--color-surface-2)",
          borderColor: "var(--color-border)",
          color: "var(--color-text)",
        }}
      />
    </div>
  );
}

function DescriptionTab({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
        リソースパックの説明を入力してください．
      </p>
      <textarea
        placeholder="例: 自分で選んだBGMを追加するリソースパック"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:border-primary transition-colors resize-none"
        style={{
          backgroundColor: "var(--color-surface-2)",
          borderColor: "var(--color-border)",
          color: "var(--color-text)",
        }}
      />
    </div>
  );
}

function IconTab({
  iconData,
  iconFileName,
  onChange,
}: {
  iconData: ArrayBuffer | null;
  iconFileName: string;
  onChange: (data: ArrayBuffer, fileName: string) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const [converting, setConverting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const iconUrl = iconData
    ? URL.createObjectURL(new Blob([iconData], { type: "image/png" }))
    : "/square.png";

  async function handleFile(file: File) {
    if (!file.type.startsWith("image/")) {
      toast("画像ファイルを選択してください", "warning");
      return;
    }
    setConverting(true);
    try {
      const data = await convertToPng(file);
      onChange(data, file.name);
    } catch (e) {
      toast(
        `変換エラー: ${e instanceof Error ? e.message : String(e)}`,
        "error",
      );
    } finally {
      setConverting(false);
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
        リソースパックのアイコンを選択してください．PNG/JPEG/WebP
        等に対応しています．
      </p>
      <div
        className={`relative rounded-xl border-2 border-dashed p-6 flex flex-col items-center gap-4 cursor-pointer transition-colors ${dragging ? "border-primary" : ""}`}
        style={{
          borderColor: dragging
            ? "var(--color-primary)"
            : "var(--color-border)",
          backgroundColor: "var(--color-surface-2)",
        }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const f = e.dataTransfer.files[0];
          if (f) handleFile(f);
        }}
      >
        <img
          src={iconUrl}
          alt="icon"
          className="w-24 h-24 rounded-xl object-cover"
        />
        {converting ? (
          <div
            className="flex items-center gap-2 text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            <Loader2 size={14} className="animate-spin" />
            PNG に変換中...
          </div>
        ) : (
          <div className="text-center">
            <p
              className="text-sm font-medium"
              style={{ color: "var(--color-text)" }}
            >
              {iconFileName || "クリックまたはドロップ"}
            </p>
            <p
              className="text-xs mt-1"
              style={{ color: "var(--color-text-muted)" }}
            >
              PNG・JPEG・WebP・BMP
            </p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
      </div>
    </div>
  );
}

function SoundItem({
  sound,
  index,
  onRemove,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: {
  sound: SoundFile;
  index: number;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  function togglePlay() {
    const url = URL.createObjectURL(
      new Blob([sound.data], { type: "audio/ogg" }),
    );
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.play();
      setPlaying(true);
      audio.onended = () => setPlaying(false);
    }
  }

  return (
    <div
      className="flex items-center gap-2 p-3 rounded-lg border"
      style={{
        backgroundColor: "var(--color-surface-2)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="flex flex-col gap-0.5">
        <button
          onClick={onMoveUp}
          disabled={isFirst}
          className="p-0.5 rounded disabled:opacity-20 hover:bg-border cursor-pointer disabled:cursor-not-allowed"
          style={{ color: "var(--color-text-muted)" }}
        >
          <GripVertical size={12} />
        </button>
        <button
          onClick={onMoveDown}
          disabled={isLast}
          className="p-0.5 rounded disabled:opacity-20 hover:bg-border cursor-pointer disabled:cursor-not-allowed"
          style={{ color: "var(--color-text-muted)" }}
        >
          <GripVertical size={12} />
        </button>
      </div>
      <span
        className="text-xs w-5 text-center shrink-0"
        style={{ color: "var(--color-text-muted)" }}
      >
        {index}
      </span>
      <button
        onClick={togglePlay}
        className="p-1.5 rounded-full transition-colors cursor-pointer shrink-0"
        style={{
          backgroundColor: "var(--color-border)",
          color: "var(--color-text)",
        }}
      >
        {playing ? <Pause size={12} /> : <Play size={12} />}
      </button>
      <span
        className="flex-1 text-sm truncate"
        style={{ color: "var(--color-text)" }}
      >
        {sound.fileName}
      </span>
      <button
        onClick={onRemove}
        className="p-1 rounded hover:bg-border cursor-pointer shrink-0"
        style={{ color: "var(--color-text-muted)" }}
      >
        <X size={14} />
      </button>
    </div>
  );
}

function SoundsTab({
  sounds,
  onChange,
}: {
  sounds: SoundFile[];
  onChange: (s: SoundFile[]) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  async function handleFiles(files: FileList | File[]) {
    const arr = Array.from(files).filter(
      (f) =>
        f.type.startsWith("audio/") ||
        /\.(ogg|mp3|wav|flac|m4a|aac)$/i.test(f.name),
    );
    if (arr.length === 0) {
      toast("対応している音声ファイルを選択してください", "warning");
      return;
    }
    setConverting(true);
    const added: SoundFile[] = [];
    for (const f of arr) {
      try {
        const data = await convertToOgg(f, setProgress);
        added.push({
          id: crypto.randomUUID(),
          fileName: f.name.replace(/\.[^.]+$/, ".ogg"),
          data,
        });
      } catch (e) {
        toast(
          `${f.name} の変換に失敗しました: ${e instanceof Error ? e.message : String(e)}`,
          "error",
        );
      }
    }
    setConverting(false);
    setProgress(0);
    if (added.length > 0) onChange([...sounds, ...added]);
  }

  function remove(id: string) {
    onChange(sounds.filter((s) => s.id !== id));
  }

  function move(index: number, direction: -1 | 1) {
    const next = [...sounds];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  return (
    <div className="space-y-3">
      <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
        追加するBGMを選択してください．OGG/MP3/WAV/FLAC/M4A/AAC
        に対応しています．
      </p>
      <div
        className={`rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition-colors ${dragging ? "border-primary" : ""}`}
        style={{
          borderColor: dragging
            ? "var(--color-primary)"
            : "var(--color-border)",
          backgroundColor: "var(--color-surface-2)",
        }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
      >
        {converting ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2
              size={20}
              className="animate-spin"
              style={{ color: "var(--color-primary)" }}
            />
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              OGG に変換中... {Math.round(progress * 100)}%
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Upload size={20} style={{ color: "var(--color-text-muted)" }} />
            <p
              className="text-sm font-medium"
              style={{ color: "var(--color-text)" }}
            >
              クリックまたはドロップでファイルを追加
            </p>
            <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
              OGG · MP3 · WAV · FLAC · M4A · AAC
            </p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="audio/*,.ogg,.flac"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) handleFiles(e.target.files);
          }}
        />
      </div>
      {sounds.length > 0 && (
        <div className="space-y-2 mt-2">
          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            {sounds.length} 件の音源（ランダムに再生されます）
          </p>
          {sounds.map((s, i) => (
            <SoundItem
              key={s.id}
              sound={s}
              index={i}
              onRemove={() => remove(s.id)}
              onMoveUp={() => move(i, -1)}
              onMoveDown={() => move(i, 1)}
              isFirst={i === 0}
              isLast={i === sounds.length - 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function VolumeTab({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
        BGMの音量を設定してください．
      </p>
      <div className="flex items-center gap-4">
        <input
          type="range"
          min={0}
          max={100}
          step={10}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 accent-primary"
        />
        <span
          className="text-lg font-bold w-14 text-right"
          style={{ color: "var(--color-text)" }}
        >
          {value}%
        </span>
      </div>
      <div
        className="flex justify-between text-xs"
        style={{ color: "var(--color-text-muted)" }}
      >
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}

function VersionTab({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
        マイクラのバージョンを設定してください．
      </p>
      <div className="grid grid-cols-1 gap-2 max-h-80 overflow-y-auto pr-1">
        {Object.keys(FORMAT_VERSIONS).sort((a, b) => Number(b) - Number(a)).map((packFmt) => (
          <button
            key={packFmt}
            onClick={() => onChange(packFmt)}
            className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${value === packFmt ? "border-primary font-medium" : ""}`}
            style={{
              backgroundColor:
                value === packFmt
                  ? "color-mix(in srgb, var(--color-primary) 15%, transparent)"
                  : "var(--color-surface-2)",
              borderColor:
                value === packFmt ? "var(--color-primary)" : "var(--color-border)",
              color:
                value === packFmt ? "var(--color-primary)" : "var(--color-text)",
            }}
          >
            {FORMAT_VERSIONS[packFmt]}
            <span className="ml-2 text-xs opacity-60">
              pack_format: {packFmt}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---- Main Page ----

export function ProjectEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [project, setProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("name");
  const [saving, setSaving] = useState(false);
  const [showBuildDialog, setShowBuildDialog] = useState(false);

  useEffect(() => {
    if (!id) return;
    getProject(id).then((p) => {
      if (!p) {
        navigate("/projects");
        return;
      }
      setProject(p);
    });
  }, [id, navigate]);

  const update = useCallback(
    <K extends keyof Project>(key: K, value: Project[K]) => {
      setProject((prev) =>
        prev ? { ...prev, [key]: value, updatedAt: new Date() } : prev,
      );
    },
    [],
  );

  async function handleSave() {
    if (!project) return;
    setSaving(true);
    try {
      await saveProject(project);
      toast("保存しました", "success");
    } catch {
      toast("保存に失敗しました", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleBuild() {
    if (!project) return;
    const error = validateProject(project);
    if (error) {
      toast(error, "warning");
      return;
    }
    setShowBuildDialog(true);
    try {
      await saveProject(project);
      const blob = await buildResourcePack(project);
      downloadBlob(blob, `${project.name}.zip`);
      toast("リソースパックを作成しました", "success");
    } catch (e) {
      toast(
        `作成に失敗しました: ${e instanceof Error ? e.message : String(e)}`,
        "error",
      );
    } finally {
      setShowBuildDialog(false);
    }
  }

  if (!project) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2
          size={24}
          className="animate-spin"
          style={{ color: "var(--color-text-muted)" }}
        />
      </div>
    );
  }

  const ActiveIcon = tabs.find((t) => t.id === activeTab)?.icon ?? Tag;

  return (
    <div className="flex flex-col h-screen md:h-auto max-w-2xl mx-auto">
      {/* Header */}
      <div
        className="sticky top-0 z-10 flex items-center gap-3 px-4 py-3 border-b"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <Button variant="ghost" size="sm" onClick={() => navigate("/projects")}>
          <ArrowLeft size={16} />
        </Button>
        <span
          className="flex-1 font-semibold text-sm truncate"
          style={{ color: "var(--color-text)" }}
        >
          {project.name || "(無題)"}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Save size={15} />
          )}
        </Button>
        <Button variant="primary" size="sm" onClick={handleBuild}>
          <Download size={15} />
          <span className="hidden sm:inline">作成する</span>
        </Button>
      </div>

      {/* Tab bar */}
      <div
        className="flex border-b overflow-x-auto scrollbar-hide"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        {tabs.map(({ id: tabId, label, icon: Icon }) => (
          <button
            key={tabId}
            onClick={() => setActiveTab(tabId)}
            className={`flex items-center gap-1.5 px-4 py-3 text-xs whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
              activeTab === tabId
                ? "border-primary font-medium"
                : "border-transparent"
            }`}
            style={{
              color:
                activeTab === tabId
                  ? "var(--color-primary)"
                  : "var(--color-text-muted)",
            }}
          >
            <Icon size={13} />
            {label}
          </button>
        ))}
      </div>

      {/* Validation hint - below tab bar */}
      {validateProject(project) && (
        <div
          className="mx-4 mt-3 flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--color-danger) 15%, transparent)",
            color: "var(--color-danger)",
          }}
        >
          <AlertCircle size={13} className="shrink-0" />
          {validateProject(project)}
        </div>
      )}

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="flex items-center gap-2 mb-4">
          <ActiveIcon size={16} style={{ color: "var(--color-primary)" }} />
          <span
            className="text-sm font-medium"
            style={{ color: "var(--color-text)" }}
          >
            {tabs.find((t) => t.id === activeTab)?.label}
          </span>
        </div>
        {activeTab === "name" && (
          <NameTab value={project.name} onChange={(v) => update("name", v)} />
        )}
        {activeTab === "description" && (
          <DescriptionTab
            value={project.description}
            onChange={(v) => update("description", v)}
          />
        )}
        {activeTab === "icon" && (
          <IconTab
            iconData={project.iconData}
            iconFileName={project.iconFileName}
            onChange={(data, fileName) => {
              update("iconData", data);
              update("iconFileName", fileName);
            }}
          />
        )}
        {activeTab === "sounds" && (
          <SoundsTab
            sounds={project.sounds}
            onChange={(s) => update("sounds", s)}
          />
        )}
        {activeTab === "volume" && (
          <VolumeTab
            value={project.volume ?? DEFAULT_VOLUME}
            onChange={(v) => update("volume", v)}
          />
        )}
        {activeTab === "version" && (
          <VersionTab
            value={project.version ?? DEFAULT_VERSION}
            onChange={(v) => update("version", v)}
          />
        )}
      </div>

      {/* Build dialog */}
      <Dialog
        open={showBuildDialog}
        onClose={() => {}}
        title="リソースパックを作成中"
      >
        <div className="flex flex-col items-center gap-4 py-4">
          <Loader2
            size={32}
            className="animate-spin"
            style={{ color: "var(--color-primary)" }}
          />
          <p
            className="text-sm text-center"
            style={{ color: "var(--color-text-muted)" }}
          >
            ZIP ファイルを生成しています...
            <br />
            ファイル数やサイズにより時間がかかる場合があります．
          </p>
        </div>
      </Dialog>

    </div>
  );
}

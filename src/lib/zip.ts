import JSZip from 'jszip'
import { BLANK_SOUNDS_OBJ } from './constants'
import type { Project } from '@/types/project'

function getPackMcmeta(description: string, version: string) {
  const format = Number(version) || 15
  return {
    pack: {
      min_format: 15,
      max_format: format,
      pack_format: format,
      supported_formats: [15, format],
      description,
    },
  }
}

function getSoundsJson(soundCount: number, volume: number) {
  const sounds = Array.from({ length: soundCount }, (_, i) => ({
    name: `bgm/${i}`,
    stream: true,
    volume: volume / 100,
  }))
  return { ...BLANK_SOUNDS_OBJ, bgm: { sounds } }
}

export function validateProject(project: Project): string | null {
  if (!project.name.trim()) return 'リソースパックの名前を入力してください'
  if (!project.description.trim()) return 'リソースパックの説明を入力してください'
  if (!project.iconData) return 'リソースパックのアイコンを選択してください'
  if (project.sounds.length === 0) return '追加するBGMを選択してください'
  return null
}

export async function buildResourcePack(project: Project): Promise<Blob> {
  const zip = new JSZip()

  zip.file('pack.mcmeta', JSON.stringify(getPackMcmeta(project.description, project.version)))
  zip.file('assets/minecraft/sounds.json', JSON.stringify(getSoundsJson(project.sounds.length, project.volume)))
  zip.file('pack.png', project.iconData!)

  for (const [i, sound] of project.sounds.entries()) {
    zip.file(`assets/minecraft/sounds/bgm/${i}.ogg`, sound.data)
  }

  return zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 9 } })
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

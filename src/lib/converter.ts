import { FFmpeg } from '@ffmpeg/ffmpeg'
import { fetchFile, toBlobURL } from '@ffmpeg/util'

let ffmpeg: FFmpeg | null = null
let loaded = false

async function getFFmpeg(onProgress?: (ratio: number) => void): Promise<FFmpeg> {
  if (ffmpeg && loaded) return ffmpeg

  ffmpeg = new FFmpeg()

  if (onProgress) {
    ffmpeg.on('progress', ({ progress }) => onProgress(progress))
  }

  const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm'
  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
  })

  loaded = true
  return ffmpeg
}

export async function convertToOgg(
  file: File,
  onProgress?: (ratio: number) => void,
): Promise<ArrayBuffer> {
  if (file.name.toLowerCase().endsWith('.ogg')) {
    return file.arrayBuffer()
  }

  const ff = await getFFmpeg(onProgress)
  const inputName = `input_${Date.now()}.${file.name.split('.').pop()}`
  const outputName = `output_${Date.now()}.ogg`

  await ff.writeFile(inputName, await fetchFile(file))
  await ff.exec(['-i', inputName, '-c:a', 'libvorbis', '-q:a', '4', outputName])

  const data = await ff.readFile(outputName)
  await ff.deleteFile(inputName)
  await ff.deleteFile(outputName)

  const uint8 = data as Uint8Array
  const copy = new ArrayBuffer(uint8.byteLength)
  new Uint8Array(copy).set(uint8)
  return copy
}

export async function convertToPng(file: File): Promise<ArrayBuffer> {
  if (file.name.toLowerCase().endsWith('.png')) {
    return file.arrayBuffer()
  }

  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0)
      URL.revokeObjectURL(url)
      canvas.toBlob((blob) => {
        if (!blob) { reject(new Error('PNG変換に失敗しました')); return }
        blob.arrayBuffer().then(resolve).catch(reject)
      }, 'image/png')
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('画像の読み込みに失敗しました'))
    }
    img.src = url
  })
}

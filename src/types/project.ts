export interface SoundFile {
  id: string
  fileName: string
  data: ArrayBuffer
}

export interface Project {
  id: string
  name: string
  description: string
  iconData: ArrayBuffer | null
  iconFileName: string
  sounds: SoundFile[]
  volume: number
  version: string
  updatedAt: Date
}

import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Pencil, Trash2, FolderOpen } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { useToast } from '@/components/ui/Toast'
import { getAllProjects, saveProject, deleteProject, createProject } from '@/lib/db'
import type { Project } from '@/types/project'

function ProjectCard({ project, onEdit, onDelete }: { project: Project; onEdit: () => void; onDelete: () => void }) {
  const iconSrc = project.iconData
    ? URL.createObjectURL(new Blob([project.iconData], { type: 'image/png' }))
    : '/square.png'

  return (
    <div
      className="flex items-center gap-3 p-4 rounded-xl border transition-colors group"
      style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <img src={iconSrc} alt="icon" className="w-12 h-12 rounded-lg object-cover shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate" style={{ color: 'var(--color-text)' }}>{project.name}</p>
        <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--color-text-muted)' }}>
          {project.sounds.length} 件の音源 · {project.version}
        </p>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="sm" onClick={onEdit} title="編集">
          <Pencil size={15} />
        </Button>
        <Button variant="ghost" size="sm" onClick={onDelete} title="削除" className="text-danger! hover:text-danger-hover!">
          <Trash2 size={15} />
        </Button>
      </div>
    </div>
  )
}

export function ProjectsPage() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [projects, setProjects] = useState<Project[]>([])
  const [newName, setNewName] = useState('')
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null)
  const [creating, setCreating] = useState(false)

  const load = useCallback(async () => {
    setProjects(await getAllProjects())
  }, [])

  useEffect(() => { load() }, [load])

  async function handleCreate() {
    const name = newName.trim()
    if (!name) { toast('プロジェクト名を入力してください', 'warning'); return }
    const existing = projects.find((p) => p.name === name)
    if (existing) { toast('同じ名前のプロジェクトが既に存在します', 'warning'); return }
    const project = createProject(name)
    await saveProject(project)
    setNewName('')
    setCreating(false)
    toast('プロジェクトを作成しました', 'success')
    await load()
    navigate(`/projects/${project.id}`)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    await deleteProject(deleteTarget.id)
    setDeleteTarget(null)
    toast('プロジェクトを削除しました', 'success')
    await load()
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>プロジェクト一覧</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
            プロジェクトに設定を保存して，あとから変更できます
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setCreating(true)}>
          <Plus size={15} />
          新規作成
        </Button>
      </div>

      {projects.length === 0 ? (
        <div
          className="rounded-xl border border-dashed p-12 text-center"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <FolderOpen size={40} className="mx-auto mb-3" style={{ color: 'var(--color-text-muted)' }} />
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            まだプロジェクトがありません
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>「新規作成」ボタンから始めましょう</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onEdit={() => navigate(`/projects/${p.id}`)}
              onDelete={() => setDeleteTarget(p)}
            />
          ))}
        </div>
      )}

      {/* Create dialog */}
      <Dialog open={creating} onClose={() => setCreating(false)} title="新規プロジェクト">
        <div className="space-y-4">
          <input
            type="text"
            placeholder="プロジェクト名"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleCreate() }}
            autoFocus
            className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:border-primary transition-colors"
            style={{
              backgroundColor: 'var(--color-surface-2)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          />
          <div className="flex gap-2 justify-end">
            <Button variant="secondary" onClick={() => setCreating(false)}>キャンセル</Button>
            <Button variant="primary" onClick={handleCreate}>作成する</Button>
          </div>
        </div>
      </Dialog>

      {/* Delete dialog */}
      <Dialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="プロジェクトを削除">
        <div className="space-y-4">
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            「<span style={{ color: 'var(--color-text)' }}>{deleteTarget?.name}</span>」を削除しますか？この操作は取り消せません．
          </p>
          <div className="flex gap-2 justify-end">
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>キャンセル</Button>
            <Button variant="danger" onClick={handleDelete}>削除する</Button>
          </div>
        </div>
      </Dialog>
    </div>
  )
}

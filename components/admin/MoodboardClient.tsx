'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'
import type { Moodboard } from '@prisma/client'

const COLORS = ['#FF4500', '#0066FF', '#00AA55', '#9B59B6', '#F39C12', '#E74C3C', '#1ABC9C', '#E67E22']

interface CardProps {
  item: Moodboard
  onUpdate: (item: Moodboard) => void
  onDelete: (id: string) => void
}

function MoodCard({ item, onUpdate, onDelete }: CardProps) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(item.title)
  const [content, setContent] = useState(item.content)
  const [color, setColor] = useState(item.color)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch(`/api/moodboard/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, color }),
      })
      if (res.ok) {
        const updated = await res.json()
        onUpdate(updated)
        setEditing(false)
        toast.success('Not güncellendi!')
      }
    } catch {
      toast.error('Güncelleme başarısız.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Bu notu silmek istediğinden emin misin?')) return
    const res = await fetch(`/api/moodboard/${item.id}`, { method: 'DELETE' })
    if (res.ok) {
      onDelete(item.id)
      toast.success('Not silindi.')
    }
  }

  return (
    <div
      className="card p-5 flex flex-col gap-3 relative group"
      style={{ borderTop: `3px solid ${item.color}` }}
    >
      {editing ? (
        <>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full bg-bg-tertiary border border-border rounded-lg px-3 py-2 text-sm font-display font-semibold text-fg focus:outline-none focus:border-accent/50 transition-all"
            placeholder="Not başlığı..."
          />
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={6}
            className="w-full bg-bg-tertiary border border-border rounded-lg px-3 py-2 text-sm text-fg-muted focus:outline-none focus:border-accent/50 transition-all resize-none"
            placeholder="Notunu yaz..."
          />
          <div>
            <p className="text-xs font-mono text-fg-muted mb-2">Renk</p>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-6 h-6 rounded-full transition-transform ${color === c ? 'scale-125 ring-2 ring-offset-2 ring-offset-bg-secondary ring-white/50' : 'hover:scale-110'}`}
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary text-xs px-4 py-2 flex-1 justify-center disabled:opacity-60"
            >
              {saving ? '...' : '💾 Kaydet'}
            </button>
            <button
              onClick={() => { setEditing(false); setTitle(item.title); setContent(item.content); setColor(item.color) }}
              className="btn-secondary text-xs px-4 py-2"
            >
              İptal
            </button>
          </div>
        </>
      ) : (
        <>
          <h3 className="font-display font-bold text-fg pr-12">{item.title}</h3>
          <p className="text-fg-muted text-sm leading-relaxed whitespace-pre-wrap flex-1">
            {item.content || <span className="italic text-fg-subtle">İçerik yok...</span>}
          </p>
          <p className="text-xs font-mono text-fg-subtle">
            {new Date(item.createdAt).toLocaleDateString('tr-TR')}
          </p>
          {/* Actions */}
          <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setEditing(true)}
              className="w-7 h-7 rounded-lg bg-bg-tertiary hover:bg-bg text-fg-muted hover:text-fg text-xs transition-all flex items-center justify-center"
              title="Düzenle"
            >
              ✏️
            </button>
            <button
              onClick={handleDelete}
              className="w-7 h-7 rounded-lg bg-bg-tertiary hover:bg-red-500/20 text-fg-muted hover:text-red-400 text-xs transition-all flex items-center justify-center"
              title="Sil"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function NewCardForm({ onCreated }: { onCreated: (item: Moodboard) => void }) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [color, setColor] = useState(COLORS[0])
  const [saving, setSaving] = useState(false)

  const handleCreate = async () => {
    if (!title.trim()) return toast.error('Başlık zorunlu.')
    setSaving(true)
    try {
      const res = await fetch('/api/moodboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, color }),
      })
      if (res.ok) {
        const item = await res.json()
        onCreated(item)
        setTitle(''); setContent(''); setColor(COLORS[0]); setOpen(false)
        toast.success('Not oluşturuldu! 🎨')
      }
    } catch {
      toast.error('Oluşturma başarısız.')
    } finally {
      setSaving(false)
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="card p-5 border-dashed hover:border-accent/40 flex items-center justify-center gap-2 text-fg-muted hover:text-fg transition-all min-h-[160px] cursor-pointer"
      >
        <span className="text-2xl">+</span>
        <span className="text-sm font-medium">Yeni Not Ekle</span>
      </button>
    )
  }

  return (
    <div className="card p-5 space-y-3" style={{ borderTop: `3px solid ${color}` }}>
      <input
        autoFocus
        value={title}
        onChange={e => setTitle(e.target.value)}
        className="w-full bg-bg-tertiary border border-border rounded-lg px-3 py-2 text-sm font-display font-semibold text-fg focus:outline-none focus:border-accent/50 transition-all"
        placeholder="Not başlığı..."
      />
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        rows={5}
        className="w-full bg-bg-tertiary border border-border rounded-lg px-3 py-2 text-sm text-fg-muted focus:outline-none focus:border-accent/50 transition-all resize-none"
        placeholder="Notunu yaz..."
      />
      <div className="flex gap-2 flex-wrap">
        {COLORS.map(c => (
          <button
            key={c}
            type="button"
            onClick={() => setColor(c)}
            className={`w-6 h-6 rounded-full transition-transform ${color === c ? 'scale-125 ring-2 ring-offset-2 ring-offset-bg-secondary ring-white/50' : 'hover:scale-110'}`}
            style={{ background: c }}
          />
        ))}
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleCreate}
          disabled={saving}
          className="btn-primary text-xs px-4 py-2 flex-1 justify-center disabled:opacity-60"
        >
          {saving ? '...' : '✨ Oluştur'}
        </button>
        <button onClick={() => setOpen(false)} className="btn-secondary text-xs px-4 py-2">
          İptal
        </button>
      </div>
    </div>
  )
}

export default function MoodboardClient({ initialItems }: { initialItems: Moodboard[] }) {
  const [items, setItems] = useState<Moodboard[]>(initialItems)

  const handleCreated = (item: Moodboard) => setItems(prev => [item, ...prev])
  const handleUpdated = (updated: Moodboard) =>
    setItems(prev => prev.map(i => (i.id === updated.id ? updated : i)))
  const handleDeleted = (id: string) => setItems(prev => prev.filter(i => i.id !== id))

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <NewCardForm onCreated={handleCreated} />
      {items.map(item => (
        <MoodCard
          key={item.id}
          item={item}
          onUpdate={handleUpdated}
          onDelete={handleDeleted}
        />
      ))}
    </div>
  )
}

'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import toast from 'react-hot-toast'

const TipTapEditor = dynamic(() => import('./TipTapEditor'), { ssr: false })

export default function AboutEditorClient({ initialContent }: { initialContent: string }) {
  const [content, setContent] = useState(initialContent)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/about', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      })
      if (res.ok) {
        toast.success('Hakkımızda sayfası güncellendi! 🎉')
      } else {
        toast.error('Kaydetme başarısız.')
      }
    } catch {
      toast.error('Bağlantı hatası.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <TipTapEditor
        content={content}
        onChange={setContent}
        placeholder="Hakkımızda içeriğini buraya yazın..."
        minHeight="500px"
      />
      <div className="flex items-center justify-between">
        <p className="text-xs text-fg-muted font-mono">
          Değişiklikler kaydedilince /about sayfasına yansır.
        </p>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary disabled:opacity-60"
        >
          {saving ? 'Kaydediliyor...' : '💾 Kaydet'}
        </button>
      </div>
    </div>
  )
}

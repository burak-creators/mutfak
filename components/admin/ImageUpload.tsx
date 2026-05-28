'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import toast from 'react-hot-toast'

interface Props {
  value: string
  onChange: (url: string) => void
  label?: string
}

export default function ImageUpload({ value, onChange, label = 'Kapak Görseli' }: Props) {
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setUploading(true)
    const fd = new FormData()
    fd.append('file', file)
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const data = await res.json()
      if (res.ok) {
        onChange(data.url)
        toast.success('Görsel yüklendi!')
      } else {
        toast.error(data.error || 'Yükleme başarısız')
      }
    } catch {
      toast.error('Yükleme hatası')
    } finally {
      setUploading(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file?.type.startsWith('image/')) handleFile(file)
  }

  return (
    <div>
      <label className="block text-xs font-mono text-fg-muted mb-2">{label}</label>
      <div
        className={`relative border-2 border-dashed rounded-xl transition-colors cursor-pointer ${
          value ? 'border-border' : 'border-border hover:border-accent/40'
        }`}
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        onClick={() => !value && inputRef.current?.click()}
      >
        {value ? (
          <div className="relative">
            <div className="relative aspect-video rounded-xl overflow-hidden">
              <Image src={value} alt="Cover" fill className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={e => { e.stopPropagation(); inputRef.current?.click() }}
                className="btn-secondary text-xs px-3 py-1.5 bg-bg"
              >
                Değiştir
              </button>
              <button
                type="button"
                onClick={e => { e.stopPropagation(); onChange('') }}
                className="text-xs px-3 py-1.5 bg-red-500/80 text-white rounded-lg hover:bg-red-500"
              >
                Kaldır
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            {uploading ? (
              <>
                <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-sm text-fg-muted">Yükleniyor...</p>
              </>
            ) : (
              <>
                <div className="text-4xl mb-3">🖼️</div>
                <p className="text-sm font-medium text-fg mb-1">Görsel yükle</p>
                <p className="text-xs text-fg-muted">Sürükle bırak veya tıkla · PNG, JPG, WebP · Max 5MB</p>
              </>
            )}
          </div>
        )}
      </div>

      {/* URL input as fallback */}
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Ya da görsel URL'si girin..."
        className="mt-2 w-full bg-bg-tertiary border border-border rounded-xl px-4 py-2.5 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent/50 text-xs font-mono transition-all"
      />

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={e => {
          const file = e.target.files?.[0]
          if (file) handleFile(file)
          e.target.value = ''
        }}
      />
    </div>
  )
}

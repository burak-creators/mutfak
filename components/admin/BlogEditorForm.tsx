'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import ImageUpload from './ImageUpload'
import toast from 'react-hot-toast'
import { createSlug } from '@/lib/utils'

const TipTapEditor = dynamic(() => import('./TipTapEditor'), { ssr: false })

interface PostData {
  id?: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  published: boolean
  featured: boolean
}

interface Props {
  initialData?: Partial<PostData>
  mode: 'create' | 'edit'
}

export default function BlogEditorForm({ initialData, mode }: Props) {
  const router = useRouter()
  const [data, setData] = useState<PostData>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverImage: '',
    published: false,
    featured: false,
    ...initialData,
  })
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(!!initialData?.slug)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!slugManuallyEdited && data.title) {
      setData(prev => ({ ...prev, slug: createSlug(prev.title) }))
    }
  }, [data.title, slugManuallyEdited])

  const set = (key: keyof PostData, value: string | boolean) =>
    setData(prev => ({ ...prev, [key]: value }))

  const handleSave = async (publishState?: boolean) => {
    if (!data.title) return toast.error('Başlık zorunludur.')
    setSaving(true)
    const body = { ...data, published: publishState !== undefined ? publishState : data.published }
    try {
      const endpoints = mode === 'edit'
        ? [`/api/posts/${data.id}`, `/posts/${data.id}`]
        : ['/api/posts', '/posts']
      let res: Response | undefined

      for (const endpoint of endpoints) {
        res = await fetch(endpoint, {
          method: mode === 'edit' ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
        if (res.status !== 404) break
      }

      if (!res) throw new Error('POST endpoint bulunamadı.')

      if (res.ok) {
        toast.success(mode === 'edit' ? 'Yazı güncellendi!' : 'Yazı oluşturuldu!')
        router.push('/admin/blog')
        router.refresh()
      } else {
        const err = await res.json().catch(() => ({}))
        toast.error(err.error || 'Kayıt başarısız.')
      }
    } catch {
      toast.error('Bağlantı hatası.')
    } finally {
      setSaving(false)
    }
  }

  const inputClass = "w-full bg-bg-tertiary border border-border rounded-xl px-4 py-3 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all text-sm"

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Editor */}
      <div className="lg:col-span-2 space-y-5">
        <div>
          <input
            type="text"
            value={data.title}
            onChange={e => set('title', e.target.value)}
            placeholder="Yazı başlığı..."
            className="w-full bg-transparent border-b border-border text-3xl lg:text-4xl font-display font-black text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent py-3 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-fg-muted shrink-0">mutfak.com/blog/</span>
          <input
            type="text"
            value={data.slug}
            onChange={e => { set('slug', e.target.value); setSlugManuallyEdited(true) }}
            className="flex-1 bg-bg-tertiary border border-border rounded-lg px-3 py-1.5 text-xs font-mono text-fg focus:outline-none focus:border-accent/50 transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-fg-muted mb-2">Özet</label>
          <textarea
            value={data.excerpt}
            onChange={e => set('excerpt', e.target.value)}
            rows={2}
            placeholder="Kısa özet (SEO ve liste görünümü için)"
            className={`${inputClass} resize-none`}
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-fg-muted mb-2">İçerik</label>
          <TipTapEditor
            content={data.content}
            onChange={v => set('content', v)}
            placeholder="Yazmaya başlayın..."
            minHeight="400px"
          />
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        {/* Actions */}
        <div className="card p-5 space-y-3">
          <h3 className="text-sm font-display font-semibold text-fg">Yayımlama</h3>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => handleSave(true)}
              disabled={saving}
              className="btn-primary w-full justify-center disabled:opacity-60"
            >
              {saving ? 'Kaydediliyor...' : data.published ? '✓ Güncelle' : '🚀 Yayınla'}
            </button>
            <button
              onClick={() => handleSave(false)}
              disabled={saving}
              className="btn-secondary w-full justify-center disabled:opacity-60 text-sm"
            >
              Taslak Olarak Kaydet
            </button>
          </div>
        </div>

        {/* Flags */}
        <div className="card p-5 space-y-3">
          <h3 className="text-sm font-display font-semibold text-fg">Seçenekler</h3>
          {[
            { key: 'published', label: 'Yayında', desc: 'Sitede görünsün' },
            { key: 'featured', label: '⭐ Öne Çıkar', desc: 'Blog sayfasında büyük kart' },
          ].map(opt => (
            <label key={opt.key} className="flex items-start gap-3 cursor-pointer group">
              <div className={`relative mt-0.5 w-10 h-6 rounded-full transition-colors shrink-0 ${data[opt.key as keyof PostData] ? 'bg-accent' : 'bg-bg-tertiary border border-border'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${data[opt.key as keyof PostData] ? 'left-5' : 'left-1'}`} />
                <input
                  type="checkbox"
                  checked={!!data[opt.key as keyof PostData]}
                  onChange={e => set(opt.key as keyof PostData, e.target.checked)}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
              <div>
                <p className="text-sm text-fg font-medium">{opt.label}</p>
                <p className="text-xs text-fg-muted">{opt.desc}</p>
              </div>
            </label>
          ))}
        </div>

        {/* Cover Image */}
        <div className="card p-5">
          <h3 className="text-sm font-display font-semibold text-fg mb-4">Kapak Görseli</h3>
          <ImageUpload
            value={data.coverImage}
            onChange={v => set('coverImage', v)}
          />
        </div>
      </div>
    </div>
  )
}

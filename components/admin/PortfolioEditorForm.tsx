'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import ImageUpload from './ImageUpload'
import toast from 'react-hot-toast'
import { createSlug } from '@/lib/utils'

const TipTapEditor = dynamic(() => import('./TipTapEditor'), { ssr: false })

interface PortfolioData {
  id?: string
  title: string
  slug: string
  description: string
  category: string
  coverImage: string
  featured: boolean
  published: boolean
}

interface Props {
  initialData?: Partial<PortfolioData>
  mode: 'create' | 'edit'
}

const CATEGORIES = ['Sosyal Medya', 'İçerik Stratejisi', 'Web Tasarım', 'Kreatif', 'Influencer', 'Genel']

export default function PortfolioEditorForm({ initialData, mode }: Props) {
  const router = useRouter()
  const [data, setData] = useState<PortfolioData>({
    title: '', slug: '', description: '', category: 'Genel',
    coverImage: '', featured: false, published: false,
    ...initialData,
  })
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(!!initialData?.slug)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!slugManuallyEdited && data.title) {
      setData(prev => ({ ...prev, slug: createSlug(prev.title) }))
    }
  }, [data.title, slugManuallyEdited])

  const set = (key: keyof PortfolioData, value: string | boolean) =>
    setData(prev => ({ ...prev, [key]: value }))

  const handleSave = async () => {
    if (!data.title) return toast.error('Başlık zorunludur.')
    setSaving(true)
    try {
      const res = await fetch(
        mode === 'edit' ? `/api/portfolio/${data.id}` : '/api/portfolio',
        {
          method: mode === 'edit' ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        }
      )
      if (res.ok) {
        toast.success(mode === 'edit' ? 'Proje güncellendi!' : 'Proje oluşturuldu!')
        router.push('/admin/portfolio')
        router.refresh()
      } else {
        toast.error('Kayıt başarısız.')
      }
    } catch {
      toast.error('Hata oluştu.')
    } finally {
      setSaving(false)
    }
  }

  const inputClass = "w-full bg-bg-tertiary border border-border rounded-xl px-4 py-3 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all text-sm"

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-5">
        <input
          type="text"
          value={data.title}
          onChange={e => set('title', e.target.value)}
          placeholder="Proje adı..."
          className="w-full bg-transparent border-b border-border text-3xl font-display font-black text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent py-3 transition-colors"
        />

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-fg-muted shrink-0">mutfak.com/work/</span>
          <input
            type="text"
            value={data.slug}
            onChange={e => { set('slug', e.target.value); setSlugManuallyEdited(true) }}
            className="flex-1 bg-bg-tertiary border border-border rounded-lg px-3 py-1.5 text-xs font-mono text-fg focus:outline-none focus:border-accent/50 transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-fg-muted mb-2">Proje Açıklaması</label>
          <TipTapEditor
            content={data.description}
            onChange={v => set('description', v)}
            placeholder="Proje hakkında detaylar..."
            minHeight="300px"
          />
        </div>
      </div>

      <div className="space-y-5">
        <div className="card p-5">
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary w-full justify-center disabled:opacity-60"
          >
            {saving ? 'Kaydediliyor...' : mode === 'edit' ? '✓ Güncelle' : '+ Oluştur'}
          </button>
        </div>

        <div className="card p-5 space-y-4">
          <h3 className="text-sm font-display font-semibold text-fg">Detaylar</h3>
          <div>
            <label className="block text-xs font-mono text-fg-muted mb-2">Kategori</label>
            <select
              value={data.category}
              onChange={e => set('category', e.target.value)}
              className={inputClass}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {[
            { key: 'published', label: 'Yayında', desc: '/work sayfasında görünsün' },
            { key: 'featured', label: '⭐ Öne Çıkar', desc: 'Ana sayfada gösterilsin' },
          ].map(opt => (
            <label key={opt.key} className="flex items-start gap-3 cursor-pointer">
              <div className={`relative mt-0.5 w-10 h-6 rounded-full transition-colors shrink-0 ${data[opt.key as keyof PortfolioData] ? 'bg-accent' : 'bg-bg-tertiary border border-border'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${data[opt.key as keyof PortfolioData] ? 'left-5' : 'left-1'}`} />
                <input
                  type="checkbox"
                  checked={!!data[opt.key as keyof PortfolioData]}
                  onChange={e => set(opt.key as keyof PortfolioData, e.target.checked)}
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

        <div className="card p-5">
          <h3 className="text-sm font-display font-semibold text-fg mb-4">Kapak Görseli</h3>
          <ImageUpload value={data.coverImage} onChange={v => set('coverImage', v)} />
        </div>
      </div>
    </div>
  )
}

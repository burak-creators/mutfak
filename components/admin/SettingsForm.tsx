'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'

interface SettingsData {
  siteTitle?: string | null
  contactEmail?: string | null
  contactPhone?: string | null
  contactAddress?: string | null
  seoDescription?: string | null
}

export default function SettingsForm({ initialData }: { initialData: SettingsData }) {
  const [data, setData] = useState<SettingsData>({
    siteTitle: '',
    contactEmail: '',
    contactPhone: '',
    contactAddress: '',
    seoDescription: '',
    ...initialData,
  })
  const [saving, setSaving] = useState(false)

  const set = (key: keyof SettingsData, value: string) =>
    setData(prev => ({ ...prev, [key]: value }))

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        toast.success('Ayarlar kaydedildi! ✅')
      } else {
        toast.error('Kaydetme başarısız.')
      }
    } catch {
      toast.error('Bağlantı hatası.')
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'w-full bg-bg-tertiary border border-border rounded-xl px-4 py-3 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all text-sm'

  const fields = [
    {
      section: 'Site Bilgileri',
      items: [
        { key: 'siteTitle', label: 'Site Başlığı', placeholder: 'Mutfak Dijital Ajans', hint: 'Tarayıcı sekmesinde görünür.' },
        { key: 'seoDescription', label: 'SEO Açıklaması', placeholder: 'Dijitalin mutfağında lezzetli işler...', hint: 'Arama motorlarında görünür (160 karakter).' },
      ],
    },
    {
      section: 'İletişim Bilgileri',
      items: [
        { key: 'contactEmail', label: 'E-posta Adresi', placeholder: 'merhaba@mutfakajans.com', hint: 'İletişim formu bildirimleri bu adrese gider. Sayfada da gösterilir.' },
        { key: 'contactPhone', label: 'Telefon Numarası', placeholder: '+90 555 000 0000', hint: 'Boş bırakılırsa iletişim sayfasında gösterilmez.' },
        { key: 'contactAddress', label: 'Adres', placeholder: 'İzmir, Türkiye', hint: 'Boş bırakılırsa iletişim sayfasında gösterilmez.', textarea: true },
      ],
    },
  ]

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-2xl">
      {fields.map(section => (
        <div key={section.section} className="card p-6 space-y-5">
          <h2 className="font-display font-bold text-lg text-fg border-b border-border pb-4">
            {section.section}
          </h2>
          {section.items.map(field => (
            <div key={field.key}>
              <label className="block text-xs font-mono text-fg-muted mb-1.5">{field.label}</label>
              {field.textarea ? (
                <textarea
                  value={data[field.key as keyof SettingsData] || ''}
                  onChange={e => set(field.key as keyof SettingsData, e.target.value)}
                  placeholder={field.placeholder}
                  rows={3}
                  className={`${inputClass} resize-none`}
                />
              ) : (
                <input
                  type="text"
                  value={data[field.key as keyof SettingsData] || ''}
                  onChange={e => set(field.key as keyof SettingsData, e.target.value)}
                  placeholder={field.placeholder}
                  className={inputClass}
                />
              )}
              {field.hint && (
                <p className="mt-1.5 text-xs text-fg-subtle">{field.hint}</p>
              )}
            </div>
          ))}
        </div>
      ))}

      <div className="flex items-center justify-between">
        <p className="text-xs text-fg-muted font-mono">
          Değişiklikler anında yansır.
        </p>
        <button
          type="submit"
          disabled={saving}
          className="btn-primary disabled:opacity-60"
        >
          {saving ? 'Kaydediliyor...' : '💾 Değişiklikleri Kaydet'}
        </button>
      </div>
    </form>
  )
}

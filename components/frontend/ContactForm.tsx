'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'

const SUBJECTS = [
  'Proje Teklifi',
  'İş Birliği',
  'Destek',
  'Diğer',
]

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: SUBJECTS[0], message: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSent(true)
        toast.success('Mesajınız gönderildi! 🍳')
      } else {
        toast.error('Bir hata oluştu. Tekrar deneyin.')
      }
    } catch {
      toast.error('Bağlantı hatası.')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="bg-bg-secondary border border-border rounded-3xl p-12 text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h3 className="text-3xl font-display font-bold text-fg mb-4">Mesajınız Alındı!</h3>
        <p className="text-fg-muted leading-relaxed mb-8">
          En kısa sürede size döneceğiz. Ortalama yanıt süremiz 24 saattir.
        </p>
        <button
          onClick={() => { setSent(false); setForm({ name: '', email: '', subject: SUBJECTS[0], message: '' }) }}
          className="btn-secondary"
        >
          Yeni Mesaj Gönder
        </button>
      </div>
    )
  }

  const inputClass = "w-full bg-bg-tertiary border border-border rounded-xl px-4 py-3 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all text-sm"

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-mono text-fg-muted mb-2">İsim *</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Adınız Soyadınız"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-fg-muted mb-2">E-posta *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="ornek@mail.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono text-fg-muted mb-2">Konu</label>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className={inputClass}
        >
          {SUBJECTS.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-mono text-fg-muted mb-2">Mesaj *</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={6}
          placeholder="Merhaba, sizinle... hakkında konuşmak istiyorum."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Gönderiliyor...' : 'Gönder →'}
      </button>
    </form>
  )
}

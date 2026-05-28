'use client'
export const dynamic = 'force-dynamic'
import { useState, useEffect, useRef } from 'react'
import toast from 'react-hot-toast'

interface Profile { id: string; name: string; role: string; personality: string }
interface Message { id: string; role: string; content: string; createdAt: string }
interface Chat { id: string; title: string; updatedAt: string; _count: { messages: number } }
interface Brand { id: string; name: string; description: string; industry: string | null; notes: string | null }

export default function AIAssistantPage() {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null)
  const [chats, setChats] = useState<Chat[]>([])
  const [activeChatId, setActiveChatId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState<'chat' | 'brands'>('chat')
  const [brands, setBrands] = useState<Brand[]>([])
  const [brandForm, setBrandForm] = useState({ name: '', description: '', industry: '', notes: '' })
  const [savingBrand, setSavingBrand] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch('/api/ai/profiles').then(r => r.json()).then(data => {
      setProfiles(data)
      if (data.length > 0) setActiveProfile(data[0])
    })
fetch('/api/ai/brands').then(r => r.json()).then(setBrands).catch(() => setBrands([]))  }, [])

  useEffect(() => {
    if (activeProfile) {
      fetch(`/api/ai/chats?profileId=${activeProfile.id}`).then(r => r.json()).then(setChats)
    }
  }, [activeProfile])

  useEffect(() => {
    if (activeChatId) {
      fetch(`/api/ai/messages?chatId=${activeChatId}`).then(r => r.json()).then(setMessages)
    } else {
      setMessages([])
    }
  }, [activeChatId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setLoading(true)

    // Optimistic UI
    const tempId = `temp-${Date.now()}`
    setMessages(prev => [...prev, { id: tempId, role: 'user', content: userMsg, createdAt: new Date().toISOString() }])

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, chatId: activeChatId, profileId: activeProfile?.id }),
      })
      const data = await res.json()
      if (res.ok) {
        if (!activeChatId) {
          setActiveChatId(data.chatId)
          fetch(`/api/ai/chats?profileId=${activeProfile?.id}`).then(r => r.json()).then(setChats)
        }
setMessages(prev => [...prev.filter(m => m.id !== tempId), 
  { id: `user-${Date.now()}`, role: 'user', content: userMsg, createdAt: new Date().toISOString() }, 
  { id: `ai-${Date.now()}`, role: 'assistant', content: data.message, createdAt: new Date().toISOString() }
])      } else {
        toast.error(data.error || 'AI hatası')
        setMessages(prev => prev.filter(m => m.id !== tempId))
      }
    } catch {
      toast.error('Bağlantı hatası')
      setMessages(prev => prev.filter(m => m.id !== tempId))
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteChat = async (id: string) => {
    await fetch('/api/ai/chats', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    setChats(prev => prev.filter(c => c.id !== id))
    if (activeChatId === id) { setActiveChatId(null); setMessages([]) }
  }

  const handleAddBrand = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!brandForm.name || !brandForm.description) return toast.error('Ad ve açıklama zorunlu')
    setSavingBrand(true)
    try {
      const res = await fetch('/api/ai/brands', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(brandForm),
      })
      if (res.ok) {
        const brand = await res.json()
        setBrands(prev => [brand, ...prev])
        setBrandForm({ name: '', description: '', industry: '', notes: '' })
        toast.success('Marka eklendi! Embedding oluşturuldu 🧠')
      }
    } catch { toast.error('Hata oluştu') }
    finally { setSavingBrand(false) }
  }

  const handleDeleteBrand = async (id: string) => {
    await fetch('/api/ai/brands', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    setBrands(prev => prev.filter(b => b.id !== id))
    toast.success('Marka silindi')
  }

  const inputClass = "w-full bg-bg-tertiary border border-border rounded-xl px-4 py-2.5 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent/50 text-sm transition-all"

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-black text-fg">Yapay Zeka Asistanı 🤖</h1>
          <p className="text-fg-muted text-sm mt-1">Naz ve Burak ile sohbet et, marka bilgisi ekle.</p>
        </div>
        <div className="flex gap-2">
          {['chat', 'brands'].map(t => (
            <button key={t} onClick={() => setTab(t as typeof tab)}
              className={`px-4 py-2 rounded-full text-sm font-body transition-all ${tab === t ? 'bg-accent text-white' : 'bg-bg-tertiary text-fg-muted border border-border hover:text-fg'}`}>
              {t === 'chat' ? '💬 Sohbet' : '🧠 Marka Bilgisi'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-220px)]">
          {/* Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-3">
            {/* Profile selector */}
            <div className="card p-4">
              <p className="text-xs font-mono text-fg-muted mb-3">Asistan Seç</p>
              <div className="flex flex-col gap-2">
                {profiles.map(p => (
                  <button key={p.id} onClick={() => { setActiveProfile(p); setActiveChatId(null) }}
                    className={`flex items-center gap-3 p-3 rounded-xl text-left transition-all ${activeProfile?.id === p.id ? 'bg-accent/10 border border-accent/30' : 'hover:bg-bg-tertiary border border-transparent'}`}>
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-sm shrink-0">
                      {p.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-fg">{p.name}</p>
                      <p className="text-xs text-fg-muted">{p.role}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat history */}
            <div className="card p-4 flex-1 overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-mono text-fg-muted">Geçmiş</p>
                <button onClick={() => setActiveChatId(null)}
                  className="text-xs text-accent hover:underline">+ Yeni</button>
              </div>
              <div className="space-y-1">
                {chats.map(chat => (
                  <div key={chat.id}
                    className={`group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${activeChatId === chat.id ? 'bg-accent/10' : 'hover:bg-bg-tertiary'}`}
                    onClick={() => setActiveChatId(chat.id)}>
                    <p className="text-xs text-fg flex-1 truncate">{chat.title}</p>
                    <button onClick={e => { e.stopPropagation(); handleDeleteChat(chat.id) }}
                      className="opacity-0 group-hover:opacity-100 text-fg-subtle hover:text-red-400 text-xs transition-all">✕</button>
                  </div>
                ))}
                {chats.length === 0 && <p className="text-xs text-fg-subtle text-center py-4">Henüz sohbet yok</p>}
              </div>
            </div>
          </div>

          {/* Chat area */}
          <div className="lg:col-span-3 card flex flex-col overflow-hidden">
            {/* Header */}
            {activeProfile && (
              <div className="flex items-center gap-3 p-4 border-b border-border shrink-0">
                <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">
                  {activeProfile.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-fg text-sm">{activeProfile.name}</p>
                  <p className="text-xs text-fg-muted">{activeProfile.role}</p>
                </div>
                {brands.length > 0 && (
                  <span className="ml-auto text-xs font-mono bg-green-500/10 text-green-400 px-2 py-1 rounded-lg">
                    🧠 {brands.length} marka bilgisi aktif
                  </span>
                )}
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-4xl mb-4">👋</p>
                  <p className="text-fg-muted text-sm">
                    {activeProfile ? `${activeProfile.name} ile sohbete başla` : 'Bir asistan seç'}
                  </p>
                </div>
              )}
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent shrink-0 mr-2 mt-1">
                      {activeProfile?.name[0]}
                    </div>
                  )}
                  <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-accent text-white rounded-br-sm'
                      : 'bg-bg-tertiary text-fg rounded-bl-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent shrink-0 mr-2">
                    {activeProfile?.name[0]}
                  </div>
                  <div className="bg-bg-tertiary rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex gap-1">
                      {[0,1,2].map(i => (
                        <span key={i} className="chat-dot w-2 h-2 bg-fg-muted rounded-full block" />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-border flex gap-3 shrink-0">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={`${activeProfile?.name || 'Asistan'}'a bir şey sor...`}
                className={`${inputClass} flex-1`}
                disabled={loading}
              />
              <button type="submit" disabled={!input.trim() || loading}
                className="btn-primary text-sm px-5 disabled:opacity-50">
                Gönder →
              </button>
            </form>
          </div>
        </div>
      )}

      {tab === 'brands' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add brand form */}
          <div className="card p-6">
            <h2 className="font-display font-bold text-lg text-fg mb-4">🧠 Marka Bilgisi Ekle</h2>
            <p className="text-sm text-fg-muted mb-6 leading-relaxed">
              Buradaki bilgiler AI asistanına bağlam sağlar. Bir markayı sorduğunda otomatik olarak alakalı bilgiyi bulur (RAG).
            </p>
            <form onSubmit={handleAddBrand} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-fg-muted mb-1.5">Marka Adı *</label>
                <input value={brandForm.name} onChange={e => setBrandForm(p => ({...p, name: e.target.value}))}
                  placeholder="Örn: Portavita" className={inputClass} required />
              </div>
              <div>
                <label className="block text-xs font-mono text-fg-muted mb-1.5">Açıklama *</label>
                <textarea value={brandForm.description} onChange={e => setBrandForm(p => ({...p, description: e.target.value}))}
                  placeholder="Markanın ne yaptığını, hedef kitlesini, tonu detayca açıkla..."
                  rows={4} className={`${inputClass} resize-none`} required />
              </div>
              <div>
                <label className="block text-xs font-mono text-fg-muted mb-1.5">Sektör</label>
                <input value={brandForm.industry} onChange={e => setBrandForm(p => ({...p, industry: e.target.value}))}
                  placeholder="Örn: Gıda & İçecek" className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-mono text-fg-muted mb-1.5">Ekstra Notlar</label>
                <textarea value={brandForm.notes} onChange={e => setBrandForm(p => ({...p, notes: e.target.value}))}
                  placeholder="Özel stratejiler, geçmiş kampanyalar, dikkat edilecekler..."
                  rows={3} className={`${inputClass} resize-none`} />
              </div>
              <button type="submit" disabled={savingBrand} className="btn-primary w-full justify-center disabled:opacity-60">
                {savingBrand ? '⏳ Embedding oluşturuluyor...' : '+ Marka Ekle'}
              </button>
            </form>
          </div>

          {/* Brand list */}
          <div className="space-y-3">
            <h2 className="font-display font-bold text-lg text-fg">Kayıtlı Markalar ({brands.length})</h2>
            {brands.length === 0 ? (
              <div className="card p-8 text-center">
                <p className="text-3xl mb-3">🧠</p>
                <p className="text-fg-muted text-sm">Henüz marka eklenmedi.</p>
              </div>
            ) : (
              brands.map(brand => (
                <div key={brand.id} className="card p-4 group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-display font-bold text-fg">{brand.name}</p>
                        {brand.industry && (
                          <span className="text-xs font-mono bg-bg-tertiary text-fg-muted px-2 py-0.5 rounded-md">
                            {brand.industry}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-fg-muted line-clamp-2">{brand.description}</p>
                      {brand.notes && (
                        <p className="text-xs text-fg-subtle mt-1 line-clamp-1">📝 {brand.notes}</p>
                      )}
                    </div>
                    <button onClick={() => handleDeleteBrand(brand.id)}
                      className="opacity-0 group-hover:opacity-100 text-fg-subtle hover:text-red-400 transition-all text-sm p-1">
                      🗑️
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

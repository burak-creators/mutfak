'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'
import type { ContactMessage } from '@prisma/client'
import { formatDate } from '@/lib/utils'

// We need a PATCH endpoint for marking read — let's use the contact API
async function markRead(id: string, read: boolean) {
  await fetch(`/api/contact/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ read }),
  })
}

export default function MessagesClient({ initialMessages }: { initialMessages: ContactMessage[] }) {
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'unread' | 'contact' | 'chat'>('all')

  const filtered = messages.filter(m => {
    if (filter === 'unread') return !m.read
    if (filter === 'contact') return m.source === 'contact'
    if (filter === 'chat') return m.source === 'chat'
    return true
  })

  const unreadCount = messages.filter(m => !m.read).length

  const toggleRead = async (msg: ContactMessage) => {
    const newRead = !msg.read
    setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, read: newRead } : m))
    await markRead(msg.id, newRead)
  }

  const handleExpand = async (msg: ContactMessage) => {
    if (expanded === msg.id) {
      setExpanded(null)
      return
    }
    setExpanded(msg.id)
    if (!msg.read) {
      setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, read: true } : m))
      await markRead(msg.id, true)
    }
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: `Tümü (${messages.length})` },
          { key: 'unread', label: `Okunmamış (${unreadCount})` },
          { key: 'contact', label: 'Form' },
          { key: 'chat', label: 'Chat' },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key as typeof filter)}
            className={`px-4 py-1.5 rounded-full text-sm font-body transition-all ${
              filter === f.key
                ? 'bg-accent text-white'
                : 'bg-bg-tertiary text-fg-muted hover:text-fg border border-border'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-4">📭</p>
          <p className="text-fg-muted">Mesaj bulunamadı.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(msg => (
            <div
              key={msg.id}
              className={`card overflow-hidden transition-all ${!msg.read ? 'border-accent/30 bg-accent/5' : ''}`}
            >
              {/* Header row */}
              <div
                className="flex items-center gap-4 p-4 cursor-pointer hover:bg-bg-tertiary transition-colors"
                onClick={() => handleExpand(msg)}
              >
                <div className="shrink-0 flex items-center gap-2">
                  {!msg.read && <span className="w-2 h-2 rounded-full bg-accent" />}
                  <span className="text-lg">{msg.source === 'chat' ? '💬' : '✉️'}</span>
                </div>

                <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <div className="min-w-0">
                    <p className={`text-sm font-medium truncate ${!msg.read ? 'text-fg' : 'text-fg-muted'}`}>
                      {msg.name}
                    </p>
                    <p className="text-xs text-fg-subtle truncate">{msg.email}</p>
                  </div>
                  <p className={`text-sm truncate hidden sm:block ${!msg.read ? 'text-fg' : 'text-fg-muted'}`}>
                    {msg.subject}
                  </p>
                  <p className="text-xs text-fg-subtle hidden sm:block text-right">
                    {formatDate(msg.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={e => { e.stopPropagation(); toggleRead(msg) }}
                    className={`text-xs px-2 py-1 rounded-lg transition-colors ${
                      msg.read
                        ? 'text-fg-muted hover:text-fg hover:bg-bg-tertiary'
                        : 'text-accent hover:bg-accent/10'
                    }`}
                    title={msg.read ? 'Okunmadı işaretle' : 'Okundu işaretle'}
                  >
                    {msg.read ? '○' : '●'}
                  </button>
                  <span className={`text-fg-muted text-xs transition-transform ${expanded === msg.id ? 'rotate-180' : ''}`}>
                    ▾
                  </span>
                </div>
              </div>

              {/* Expanded content */}
              {expanded === msg.id && (
                <div className="px-4 pb-4 border-t border-border pt-4 space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    {[
                      { label: 'Gönderen', value: msg.name },
                      { label: 'E-posta', value: msg.email },
                      { label: 'Konu', value: msg.subject },
                      { label: 'Kaynak', value: msg.source === 'chat' ? 'Chat Widget' : 'İletişim Formu' },
                    ].map(f => (
                      <div key={f.label}>
                        <p className="font-mono text-fg-subtle mb-0.5">{f.label}</p>
                        <p className="text-fg">{f.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-bg-tertiary rounded-xl p-4">
                    <p className="text-xs font-mono text-fg-muted mb-2">Mesaj</p>
                    <p className="text-sm text-fg leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                  </div>
                  <a
                    href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                    className="btn-secondary text-xs inline-flex"
                  >
                    ↩ Yanıtla
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

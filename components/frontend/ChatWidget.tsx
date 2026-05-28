'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  id: string
  role: 'bot' | 'user'
  text: string
  isTyping?: boolean
}

const FAQ = [
  {
    question: 'Fiyatlarınız nedir?',
    answer: 'Her marka gibi her proje de kendine özgüdür! 🧑‍🍳 Fiyatlarımız hizmet kapsamına göre belirleniyor. Sana özel bir teklif hazırlayalım mı? /contact sayfasından bize ulaş.',
  },
  {
    question: 'Nasıl iletişime geçebilirim?',
    answer: 'En kolay yol: /contact sayfası veya merhaba@mutfakajans.com 📧 Ayrıca bu chat üzerinden de mesaj bırakabilirsin, 24 saat içinde döneriz!',
  },
  {
    question: 'Hangi hizmetleri veriyorsunuz?',
    answer: 'Menümüzde şunlar var 🍽️\n\n• Sosyal Medya Yönetimi\n• İçerik Stratejisi\n• Kreatif Danışmanlık\n• Influencer Marketing\n\nDetaylar için /services sayfasına bakabilirsin.',
  },
  {
    question: 'Süreç nasıl işliyor?',
    answer: 'Önce seni tanıyoruz ☕ Sonra bir strateji pişiriyoruz, tadına bakıyorsun. Beğenirsen hayata geçiriyoruz! Genelde 3-5 iş günü içinde ilk teklifi hazırlıyoruz.',
  },
]

function TypingIndicator() {
  return (
    <div className="flex gap-1 items-center px-4 py-3">
      {[0, 1, 2].map(i => (
        <span key={i} className="chat-dot w-1.5 h-1.5 bg-fg-muted rounded-full block" />
      ))}
    </div>
  )
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'bot',
      text: 'Merhaba! 👋 Mutfak\'a hoş geldin! Sana nasıl yardımcı olabilirim?',
    },
  ])
  const [input, setInput] = useState('')
  const [showFAQ, setShowFAQ] = useState(true)
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addBotMessage = (text: string, delay = 800) => {
    const typingId = Date.now().toString()
    setMessages(prev => [...prev, { id: typingId, role: 'bot', text: '', isTyping: true }])
    setTimeout(() => {
      setMessages(prev => prev.map(m => m.id === typingId ? { ...m, text, isTyping: false } : m))
    }, delay)
  }

  const handleFAQ = (faq: typeof FAQ[0]) => {
    setShowFAQ(false)
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', text: faq.question }])
    addBotMessage(faq.answer)
    setTimeout(() => {
      addBotMessage('Başka bir sorum var mı? 😊', 1600)
      setTimeout(() => setShowFAQ(true), 2400)
    }, 1200)
  }

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || sending) return
    const text = input.trim()
    setInput('')
    setShowFAQ(false)
    setSending(true)
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', text }])

    try {
      await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
    } catch {}

    addBotMessage('Mesajın alındı! 🍳 En kısa sürede sana döneceğiz. Ortalama yanıt süremiz 24 saattir.', 800)
    setSending(false)
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-accent hover:bg-accent-hover rounded-full flex items-center justify-center shadow-2xl shadow-accent/30 transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Sohbet aç"
      >
        {open ? (
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <span className="text-2xl">🍳</span>
        )}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-bg-secondary border border-border rounded-2xl shadow-2xl flex flex-col transition-all duration-300 overflow-hidden ${
          open ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
        }`}
        style={{ maxHeight: '520px' }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-border bg-bg-tertiary">
          <div className="w-9 h-9 bg-accent/20 rounded-full flex items-center justify-center text-lg">🧑‍🍳</div>
          <div>
            <p className="text-sm font-display font-semibold text-fg">Mutfak Asistanı</p>
            <p className="text-xs text-fg-muted flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              Çevrimiçi
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ maxHeight: '300px' }}>
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-accent text-white px-4 py-2.5 rounded-br-sm'
                    : 'bg-bg-tertiary text-fg px-4 py-2.5 rounded-bl-sm'
                }`}
              >
                {msg.isTyping ? <TypingIndicator /> : msg.text}
              </div>
            </div>
          ))}

          {/* FAQ Buttons */}
          {showFAQ && (
            <div className="flex flex-col gap-2 mt-2">
              {FAQ.map((faq, i) => (
                <button
                  key={i}
                  onClick={() => handleFAQ(faq)}
                  className="text-left text-xs bg-accent/10 hover:bg-accent/20 text-accent border border-accent/20 rounded-xl px-3 py-2 transition-colors"
                >
                  {faq.question}
                </button>
              ))}
              <button
                onClick={() => setShowFAQ(false)}
                className="text-left text-xs text-fg-muted hover:text-fg transition-colors px-1"
              >
                Diğer (serbest mesaj) →
              </button>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-3 border-t border-border flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Mesajınızı yazın..."
            className="flex-1 bg-bg-tertiary text-sm text-fg placeholder:text-fg-subtle rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-accent/40 transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || sending}
            className="w-9 h-9 bg-accent hover:bg-accent-hover disabled:opacity-40 rounded-xl flex items-center justify-center transition-all shrink-0"
          >
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </form>
      </div>
    </>
  )
}

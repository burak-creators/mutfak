'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

const SECRET = 'mutfak'

export default function EasterEggModal() {
  const [open, setOpen] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [shake, setShake] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const bufferRef = useRef('')
  const router = useRouter()

  const handleKeySequence = useCallback((e: KeyboardEvent) => {
    const key = e.key.toLowerCase()
    if (!/^[a-z]$/.test(key)) {
      bufferRef.current = ''
      return
    }
    bufferRef.current += key
    if (bufferRef.current.length > SECRET.length) {
      bufferRef.current = bufferRef.current.slice(-SECRET.length)
    }
    if (bufferRef.current === SECRET) {
      bufferRef.current = ''
      setOpen(true)
      setPassword('')
      setError('')
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleKeySequence)
    return () => window.removeEventListener('keydown', handleKeySequence)
  }, [handleKeySequence])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (res.ok) {
        setOpen(false)
        router.push('/admin')
      } else {
        setError('Şifre yanlış. İpucu: Mutfağın adı ne? 🤔')
        setShake(true)
        setTimeout(() => setShake(false), 500)
        setPassword('')
        inputRef.current?.focus()
      }
    } catch {
      setError('Bir hata oluştu.')
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div
        className={`relative bg-bg-secondary border border-border rounded-2xl p-8 w-full max-w-md animate-scale-in shadow-2xl ${
          shake ? 'animate-[shake_0.4s_ease]' : ''
        }`}
        style={shake ? { animation: 'shake 0.4s ease' } : {}}
      >
        {/* Close */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-fg-muted hover:text-fg p-1 rounded-lg hover:bg-bg-tertiary transition-colors"
        >
          ✕
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-2xl mb-4">
            🔑
          </div>
          <h2 className="text-2xl font-display font-bold text-fg">Admin Erişimi</h2>
          <p className="text-fg-muted text-sm mt-1">
            Easter egg&apos;i buldun! Şimdi şifreyi gir. 🐣
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              ref={inputRef}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Şifre..."
              className="w-full bg-bg-tertiary border border-border rounded-xl px-4 py-3 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all font-mono text-sm"
              autoComplete="current-password"
            />
          </div>
          {error && (
            <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading || !password}
            className="w-full btn-primary justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap →'}
          </button>
        </form>

        <p className="mt-4 text-xs text-fg-subtle text-center font-mono">
          // Ssssh, bu alanı kimse görmüyor 🤫
        </p>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) }
          20% { transform: translateX(-8px) }
          40% { transform: translateX(8px) }
          60% { transform: translateX(-6px) }
          80% { transform: translateX(6px) }
        }
      `}</style>
    </div>
  )
}

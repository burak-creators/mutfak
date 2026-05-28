'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

interface Props {
  id: string
  type: 'post' | 'portfolio' | 'moodboard'
}

const ENDPOINTS: Record<Props['type'], string> = {
  post: '/api/posts',
  portfolio: '/api/portfolio',
  moodboard: '/api/moodboard',
}

export default function DeleteButton({ id, type }: Props) {
  const [confirm, setConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleDelete = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${ENDPOINTS[type]}/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Silindi!')
        router.refresh()
      } else {
        toast.error('Silinemedi.')
      }
    } catch {
      toast.error('Hata oluştu.')
    } finally {
      setLoading(false)
      setConfirm(false)
    }
  }

  if (confirm) {
    return (
      <div className="flex items-center gap-1">
        <button
          onClick={handleDelete}
          disabled={loading}
          className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded-lg hover:bg-red-500/10 transition-colors disabled:opacity-50"
        >
          {loading ? '...' : 'Evet'}
        </button>
        <button
          onClick={() => setConfirm(false)}
          className="text-xs text-fg-muted hover:text-fg px-2 py-1 rounded-lg hover:bg-bg-tertiary transition-colors"
        >
          İptal
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => setConfirm(true)}
      className="text-xs text-fg-subtle hover:text-red-400 px-2 py-1 rounded-lg hover:bg-red-500/10 transition-colors"
    >
      Sil
    </button>
  )
}

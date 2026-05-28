export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/db'
import MoodboardClient from '@/components/admin/MoodboardClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'İlham Panosu — Mutfak Admin' }

export default async function AdminMoodboardPage() {
  const items = await prisma.moodboard.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-black text-fg">İlham Panosu 🎨</h1>
        <p className="text-fg-muted text-sm mt-1">
          Notlar, fikirler, referanslar. Kafandaki her şey buraya.
        </p>
      </div>
      <MoodboardClient initialItems={items} />
    </div>
  )
}

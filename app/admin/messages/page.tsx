export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/db'
import MessagesClient from '@/components/admin/MessagesClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Mesajlar — Mutfak Admin' }

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-black text-fg">Mesajlar 💬</h1>
        <p className="text-fg-muted text-sm mt-1">
          İletişim formu ve chat widget üzerinden gelen mesajlar.
        </p>
      </div>
      <MessagesClient initialMessages={messages} />
    </div>
  )
}

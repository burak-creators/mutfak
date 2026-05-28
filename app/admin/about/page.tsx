export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/db'
import AboutEditorClient from '@/components/admin/AboutEditorClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Hakkımızda Düzenle — Mutfak Admin' }

export default async function AdminAboutPage() {
  const about = await prisma.aboutPage.findUnique({ where: { id: 1 } })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-black text-fg">Hakkımızda 👋</h1>
        <p className="text-fg-muted text-sm mt-1">
          Sitedeki /about sayfasının içeriğini buradan düzenleyebilirsin.
        </p>
      </div>
      <AboutEditorClient initialContent={about?.content || ''} />
    </div>
  )
}

export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/db'
import SettingsForm from '@/components/admin/SettingsForm'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Ayarlar — Mutfak Admin' }

export default async function AdminSettingsPage() {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-black text-fg">Ayarlar ⚙️</h1>
        <p className="text-fg-muted text-sm mt-1">
          Site geneli ayarlar ve iletişim bilgileri.
        </p>
      </div>
      <SettingsForm initialData={settings || {}} />
    </div>
  )
}

import PortfolioEditorForm from '@/components/admin/PortfolioEditorForm'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Yeni Proje — Mutfak Admin' }

export default function NewPortfolioPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/portfolio" className="text-fg-muted hover:text-fg transition-colors text-sm">← Portföy</Link>
        <h1 className="text-2xl font-display font-black text-fg">Yeni Proje</h1>
      </div>
      <PortfolioEditorForm mode="create" />
    </div>
  )
}

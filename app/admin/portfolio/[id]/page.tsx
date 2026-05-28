import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import PortfolioEditorForm from '@/components/admin/PortfolioEditorForm'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Proje Düzenle — Mutfak Admin' }

export default async function EditPortfolioPage({ params }: { params: { id: string } }) {
  const item = await prisma.portfolioItem.findUnique({ where: { id: params.id } })
  if (!item) notFound()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/portfolio" className="text-fg-muted hover:text-fg transition-colors text-sm">← Portföy</Link>
        <h1 className="text-2xl font-display font-black text-fg">Proje Düzenle</h1>
      </div>
      <PortfolioEditorForm
        mode="edit"
        initialData={{
          id: item.id, title: item.title, slug: item.slug,
          description: item.description || '', category: item.category,
          coverImage: item.coverImage || '', featured: item.featured, published: item.published,
        }}
      />
    </div>
  )
}

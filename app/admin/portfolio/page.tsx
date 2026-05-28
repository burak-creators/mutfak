export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/db'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import DeleteButton from '@/components/admin/DeleteButton'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Portföy Yönetimi — Mutfak Admin' }

export default async function AdminPortfolioPage() {
  const items = await prisma.portfolioItem.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-black text-fg">Portföy 🖼️</h1>
          <p className="text-fg-muted text-sm mt-1">{items.length} proje</p>
        </div>
        <Link href="/admin/portfolio/new" className="btn-primary text-sm">
          + Yeni Proje
        </Link>
      </div>

      <div className="card overflow-hidden">
        {items.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-4xl mb-4">🖼️</p>
            <p className="text-fg-muted mb-4">Henüz proje eklenmemiş.</p>
            <Link href="/admin/portfolio/new" className="btn-primary text-sm">
              İlk Projeyi Ekle
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-xs font-mono text-fg-muted font-normal">Proje</th>
                <th className="text-left p-4 text-xs font-mono text-fg-muted font-normal hidden sm:table-cell">Kategori</th>
                <th className="text-left p-4 text-xs font-mono text-fg-muted font-normal hidden sm:table-cell">Durum</th>
                <th className="text-left p-4 text-xs font-mono text-fg-muted font-normal hidden md:table-cell">Tarih</th>
                <th className="p-4" />
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} className="border-b border-border last:border-0 hover:bg-bg-tertiary transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-medium text-fg">{item.title}</p>
                      {item.featured && (
                        <span className="text-xs bg-accent/10 text-accent px-1.5 py-0.5 rounded-md shrink-0">⭐ Ana Sayfa</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    <span className="text-xs font-mono bg-bg-tertiary text-fg-muted px-2 py-1 rounded-lg">
                      {item.category}
                    </span>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-mono px-2 py-1 rounded-full ${
                      item.published ? 'bg-green-500/10 text-green-400' : 'bg-fg-subtle/10 text-fg-muted'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${item.published ? 'bg-green-400' : 'bg-fg-muted'}`} />
                      {item.published ? 'Yayında' : 'Taslak'}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-fg-muted hidden md:table-cell">{formatDate(item.createdAt)}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 justify-end">
                      <Link href={`/admin/portfolio/${item.id}`} className="text-xs text-accent hover:text-accent-hover px-2 py-1 rounded-lg hover:bg-accent/10 transition-colors">
                        Düzenle
                      </Link>
                      <DeleteButton id={item.id} type="portfolio" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

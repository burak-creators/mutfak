export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/db'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import DeleteButton from '@/components/admin/DeleteButton'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Blog Yönetimi — Mutfak Admin' }

export default async function AdminBlogPage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-black text-fg">Blog ✍️</h1>
          <p className="text-fg-muted text-sm mt-1">{posts.length} yazı</p>
        </div>
        <Link href="/admin/blog/new" className="btn-primary text-sm">
          + Yeni Yazı
        </Link>
      </div>

      <div className="card overflow-hidden">
        {posts.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-4xl mb-4">📝</p>
            <p className="text-fg-muted mb-4">Henüz yazı yok.</p>
            <Link href="/admin/blog/new" className="btn-primary text-sm">
              İlk Yazıyı Ekle
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-xs font-mono text-fg-muted font-normal">Başlık</th>
                <th className="text-left p-4 text-xs font-mono text-fg-muted font-normal hidden sm:table-cell">Durum</th>
                <th className="text-left p-4 text-xs font-mono text-fg-muted font-normal hidden md:table-cell">Tarih</th>
                <th className="text-left p-4 text-xs font-mono text-fg-muted font-normal hidden md:table-cell">Görüntüleme</th>
                <th className="p-4" />
              </tr>
            </thead>
            <tbody>
              {posts.map(post => (
                <tr key={post.id} className="border-b border-border last:border-0 hover:bg-bg-tertiary transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="text-sm font-medium text-fg line-clamp-1">{post.title}</p>
                        <p className="text-xs font-mono text-fg-muted mt-0.5">/{post.slug}</p>
                      </div>
                      {post.featured && (
                        <span className="text-xs bg-accent/10 text-accent px-1.5 py-0.5 rounded-md shrink-0">⭐</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-mono px-2 py-1 rounded-full ${
                      post.published
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-fg-subtle/10 text-fg-muted'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${post.published ? 'bg-green-400' : 'bg-fg-muted'}`} />
                      {post.published ? 'Yayında' : 'Taslak'}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-fg-muted hidden md:table-cell">
                    {formatDate(post.createdAt)}
                  </td>
                  <td className="p-4 text-xs font-mono text-fg-muted hidden md:table-cell">
                    {post.viewCount}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 justify-end">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="text-xs text-fg-muted hover:text-fg px-2 py-1 rounded-lg hover:bg-bg transition-colors"
                      >
                        Gör ↗
                      </Link>
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="text-xs text-accent hover:text-accent-hover px-2 py-1 rounded-lg hover:bg-accent/10 transition-colors"
                      >
                        Düzenle
                      </Link>
                      <DeleteButton id={post.id} type="post" />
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

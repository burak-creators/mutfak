import { prisma } from '@/lib/db'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Dashboard — Mutfak Admin' }

export default async function AdminDashboard() {
  const [postCount, portfolioCount, unreadCount, topPosts, recentMessages] = await Promise.all([
    prisma.post.count(),
    prisma.portfolioItem.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.post.findMany({
      where: { published: true },
      orderBy: { viewCount: 'desc' },
      take: 3,
      select: { id: true, title: true, slug: true, viewCount: true, createdAt: true },
    }),
    prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
  ])

  const stats = [
    { label: 'Blog Yazısı', value: postCount, icon: '✍️', href: '/admin/blog' },
    { label: 'Portfolyo', value: portfolioCount, icon: '🖼️', href: '/admin/portfolio' },
    { label: 'Okunmamış Mesaj', value: unreadCount, icon: '💬', href: '/admin/messages', highlight: unreadCount > 0 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-black text-fg">Dashboard 📊</h1>
        <p className="text-fg-muted text-sm mt-1">Mutfaktan genel bir bakış.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map(s => (
          <Link
            key={s.label}
            href={s.href}
            className={`card p-6 hover:border-accent/30 transition-all group ${s.highlight ? 'border-accent/40 bg-accent/5' : ''}`}
          >
            <div className="text-3xl mb-3">{s.icon}</div>
            <div className={`text-4xl font-display font-black mb-1 ${s.highlight ? 'text-accent' : 'text-fg'}`}>
              {s.value}
            </div>
            <div className="text-sm text-fg-muted">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Posts */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-lg text-fg flex items-center gap-2">
              🔥 Fırından Yeni Çıktı
            </h2>
            <Link href="/admin/blog" className="text-xs font-mono text-accent hover:underline">
              Tümü →
            </Link>
          </div>
          {topPosts.length === 0 ? (
            <p className="text-fg-muted text-sm">Henüz yazı yok.</p>
          ) : (
            <div className="space-y-3">
              {topPosts.map((post, i) => (
                <Link
                  key={post.id}
                  href={`/admin/blog/${post.id}`}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-bg-tertiary transition-colors group"
                >
                  <span className="text-2xl font-display font-black text-fg-subtle w-8 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-fg group-hover:text-accent transition-colors truncate">
                      {post.title}
                    </p>
                    <p className="text-xs text-fg-muted">{formatDate(post.createdAt)}</p>
                  </div>
                  <span className="text-xs font-mono text-fg-muted shrink-0">
                    {post.viewCount} görüntüleme
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent Messages */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-lg text-fg flex items-center gap-2">
              💬 Son Mesajlar
            </h2>
            <Link href="/admin/messages" className="text-xs font-mono text-accent hover:underline">
              Tümü →
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="text-fg-muted text-sm">Henüz mesaj yok.</p>
          ) : (
            <div className="space-y-3">
              {recentMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${!msg.read ? 'bg-accent/5 border border-accent/20' : 'hover:bg-bg-tertiary'}`}
                >
                  <div className="w-8 h-8 rounded-full bg-bg-tertiary flex items-center justify-center text-sm shrink-0 mt-0.5">
                    {msg.source === 'chat' ? '💬' : '✉️'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-fg truncate">{msg.name}</p>
                      {!msg.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-fg-muted truncate">{msg.subject}</p>
                    <p className="text-xs text-fg-subtle mt-0.5">{formatDate(msg.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="font-display font-bold text-lg text-fg mb-4">⚡ Hızlı İşlemler</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/blog/new" className="btn-primary text-sm px-5 py-2.5">
            + Yazı Ekle
          </Link>
          <Link href="/admin/portfolio/new" className="btn-secondary text-sm px-5 py-2.5">
            + Proje Ekle
          </Link>
          <Link href="/admin/moodboard" className="btn-ghost text-sm">
            🎨 İlham Panosu
          </Link>
        </div>
      </div>
    </div>
  )
}

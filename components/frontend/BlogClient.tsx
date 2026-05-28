'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { formatDate, readingTime, stripHtml } from '@/lib/utils'

interface Post {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string | null
  featured: boolean
  createdAt: Date
}

export default function BlogClient({ posts }: { posts: Post[] }) {
  const [search, setSearch] = useState('')

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.excerpt?.toLowerCase().includes(search.toLowerCase())
  )

  const featured = search ? null : (posts.find(p => p.featured) || posts[0])
  const rest = search
    ? filtered
    : filtered.filter(p => p.id !== featured?.id)

  return (
    <div className="pt-24">
      <section className="py-20 border-b border-border">
        <div className="page-container">
          <p className="section-label mb-4">Mutfaktan Yazılar</p>
          <h1 className="text-5xl lg:text-7xl font-display font-black tracking-tighter text-fg mb-8">Blog</h1>
          <div className="relative max-w-xl">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Yazılarda ara..."
              className="w-full bg-bg-tertiary border border-border rounded-xl px-5 py-3 text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent/50 transition-all pr-12"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-fg-subtle">
              {search ? (
                <button onClick={() => setSearch('')} className="hover:text-fg transition-colors">✕</button>
              ) : '🔍'}
            </span>
          </div>
          {search && (
            <p className="text-sm text-fg-muted mt-3 font-mono">
              {filtered.length} sonuç bulundu: "<span className="text-accent">{search}</span>"
            </p>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="page-container">
          {!search && featured && (
            <Link
              href={`/blog/${featured.slug}`}
              className="group card flex flex-col lg:flex-row gap-0 mb-12 overflow-hidden hover:border-accent/20"
            >
              <div className="relative lg:w-1/2 aspect-video lg:aspect-auto bg-bg-tertiary overflow-hidden">
                {featured.coverImage ? (
                  <Image src={featured.coverImage} alt={featured.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-10">✍️</div>
                )}
                {featured.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-white text-xs font-mono px-3 py-1 rounded-full">⭐ Öne Çıkan</span>
                  </div>
                )}
              </div>
              <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
                <p className="text-xs font-mono text-fg-muted mb-4">
                  {formatDate(featured.createdAt)} · {readingTime(featured.content)} dk okuma
                </p>
                <h2 className="text-3xl lg:text-4xl font-display font-black tracking-tight text-fg mb-4 group-hover:text-accent transition-colors leading-tight">
                  {featured.title}
                </h2>
                <p className="text-fg-muted leading-relaxed mb-6 line-clamp-3">
                  {featured.excerpt || stripHtml(featured.content).slice(0, 180) + '...'}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-mono text-accent font-medium">Yazıyı Oku →</span>
              </div>
            </Link>
          )}

          {rest.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map(post => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group card hover:border-accent/20">
                  {post.coverImage && (
                    <div className="relative aspect-video overflow-hidden bg-bg-tertiary">
                      <Image src={post.coverImage} alt={post.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-xs font-mono text-fg-muted mb-3">
                      {formatDate(post.createdAt)} · {readingTime(post.content)} dk
                    </p>
                    <h3 className="font-display font-bold text-lg text-fg leading-tight mb-3 group-hover:text-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-fg-muted text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1 mt-4 text-xs font-mono text-accent">Oku →</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-6xl mb-4">{search ? '🔍' : '📝'}</p>
              <p className="text-fg-muted">
                {search ? `"${search}" için sonuç bulunamadı.` : 'Henüz yazı yayınlanmamış. Yakında! ✨'}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
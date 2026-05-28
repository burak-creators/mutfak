import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { formatDate, readingTime } from '@/lib/utils'
import type { Metadata } from 'next'

export const revalidate = 60

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await prisma.post.findUnique({ where: { slug: params.slug, published: true } })
  return {
    title: post?.title ?? 'Blog Yazısı',
    description: post?.excerpt || '',
    openGraph: post?.coverImage ? { images: [post.coverImage] } : undefined,
  }
}

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug, published: true },
  })
  if (!post) notFound()

  // Increment view count (fire and forget)
  prisma.post.update({
    where: { id: post.id },
    data: { viewCount: { increment: 1 } },
  }).catch(() => {})

  const relatedPosts = await prisma.post.findMany({
    where: { published: true, id: { not: post.id } },
    orderBy: { createdAt: 'desc' },
    take: 3,
    select: { id: true, title: true, slug: true, excerpt: true, createdAt: true },
  })

  return (
    <div className="pt-24">
      <article className="page-container py-16 max-w-4xl mx-auto">
        <Link href="/blog" className="inline-flex items-center gap-2 text-fg-muted hover:text-fg text-sm mb-12 transition-colors">
          ← Blog&apos;a Dön
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <p className="text-xs font-mono text-fg-muted">{formatDate(post.createdAt)}</p>
            <span className="text-fg-subtle">·</span>
            <p className="text-xs font-mono text-fg-muted">{readingTime(post.content)} dk okuma</p>
            {post.viewCount > 0 && (
              <>
                <span className="text-fg-subtle">·</span>
                <p className="text-xs font-mono text-fg-muted">{post.viewCount} görüntüleme</p>
              </>
            )}
          </div>
          <h1 className="text-4xl lg:text-6xl font-display font-black tracking-tighter text-fg leading-tight mb-6">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-xl text-fg-muted leading-relaxed border-l-4 border-accent pl-6">
              {post.excerpt}
            </p>
          )}
        </header>

        {/* Cover Image */}
        {post.coverImage && (
          <div className="relative aspect-video rounded-3xl overflow-hidden mb-12 bg-bg-tertiary">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
          </div>
        )}

        {/* Content */}
        <div
          className="tiptap-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center text-xl">🧑‍🍳</div>
            <div>
              <p className="text-sm font-semibold text-fg">Mutfak Ekibi</p>
              <p className="text-xs text-fg-muted">Dijital Ajans</p>
            </div>
          </div>
          <Link href="/contact" className="btn-primary text-sm px-5 py-2.5">
            Benimle Çalış →
          </Link>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-border py-16">
          <div className="page-container">
            <h2 className="text-2xl font-display font-bold text-fg mb-8">Diğer Yazılar</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedPosts.map(p => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group card p-6 hover:border-accent/20">
                  <p className="text-xs font-mono text-fg-muted mb-2">{formatDate(p.createdAt)}</p>
                  <h3 className="font-display font-semibold text-fg group-hover:text-accent transition-colors line-clamp-2">
                    {p.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

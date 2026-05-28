import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import type { Metadata } from 'next'

export const revalidate = 60

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = await prisma.portfolioItem.findUnique({ where: { slug: params.slug } })
  return {
    title: item?.title ?? 'Proje',
    description: item ? `${item.category} — ${item.title}` : '',
  }
}

export default async function WorkDetailPage({ params }: { params: { slug: string } }) {
  const item = await prisma.portfolioItem.findUnique({
    where: { slug: params.slug, published: true },
  })
  if (!item) notFound()

  return (
    <div className="pt-24">
      <div className="page-container py-16">
        <Link href="/work" className="inline-flex items-center gap-2 text-fg-muted hover:text-fg text-sm mb-12 transition-colors">
          ← İşlerimize Dön
        </Link>

        <div className="max-w-4xl">
          <span className="section-label mb-4 block">{item.category}</span>
          <h1 className="text-4xl lg:text-6xl font-display font-black tracking-tighter text-fg mb-6">
            {item.title}
          </h1>
          <p className="text-fg-muted font-mono text-sm mb-12">{formatDate(item.createdAt)}</p>
        </div>

        {item.coverImage && (
          <div className="relative aspect-video rounded-3xl overflow-hidden mb-16 bg-bg-tertiary">
            <Image src={item.coverImage} alt={item.title} fill className="object-cover" />
          </div>
        )}

        {item.description && (
          <div
            className="tiptap-content max-w-3xl"
            dangerouslySetInnerHTML={{ __html: item.description }}
          />
        )}
      </div>
    </div>
  )
}

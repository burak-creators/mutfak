import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import BlogEditorForm from '@/components/admin/BlogEditorForm'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Yazı Düzenle — Mutfak Admin' }

export default async function EditBlogPage({ params }: { params: { id: string } }) {
  const post = await prisma.post.findUnique({ where: { id: params.id } })
  if (!post) notFound()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/blog" className="text-fg-muted hover:text-fg transition-colors text-sm">
          ← Blog
        </Link>
        <h1 className="text-2xl font-display font-black text-fg">Yazı Düzenle</h1>
      </div>
      <BlogEditorForm
        mode="edit"
        initialData={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          coverImage: post.coverImage || '',
          published: post.published,
          featured: post.featured,
        }}
      />
    </div>
  )
}

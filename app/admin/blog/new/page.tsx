import BlogEditorForm from '@/components/admin/BlogEditorForm'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Yeni Yazı — Mutfak Admin' }

export default function NewBlogPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/blog" className="text-fg-muted hover:text-fg transition-colors text-sm">
          ← Blog
        </Link>
        <h1 className="text-2xl font-display font-black text-fg">Yeni Yazı</h1>
      </div>
      <BlogEditorForm mode="create" />
    </div>
  )
}

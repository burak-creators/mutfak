import { prisma } from '@/lib/db'
import type { Metadata } from 'next'
import BlogClient from '@/components/frontend/BlogClient'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Dijital pazarlama, sosyal medya ve içerik stratejisi üzerine yazılar.',
}

export const dynamic = 'force-dynamic'

export default async function BlogPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
  })

  return <BlogClient posts={posts} />
}
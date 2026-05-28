import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'
import { createSlug } from '@/lib/utils'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const all = searchParams.get('all') === 'true'

    const session = await getSession()
    const where = (!all || !session.isAdmin) ? { published: true } : {}

    const posts = await prisma.post.findMany({
      where,
      orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
      select: {
        id: true, title: true, slug: true, excerpt: true,
        published: true, featured: true, createdAt: true,
        updatedAt: true, coverImage: true, viewCount: true,
      },
    })
    return NextResponse.json(posts)
  } catch (err) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  try {
    const body = await req.json()
    const { title, excerpt, content, coverImage, published, featured, slug: rawSlug } = body

    if (!title) return NextResponse.json({ error: 'Başlık gerekli' }, { status: 400 })

    const slugBase = rawSlug || createSlug(title)
    let slug = slugBase
    let i = 1
    while (await prisma.post.findUnique({ where: { slug } })) {
      slug = `${slugBase}-${i++}`
    }

    const post = await prisma.post.create({
      data: { title, slug, excerpt: excerpt || '', content: content || '', coverImage, published: !!published, featured: !!featured },
    })
    return NextResponse.json(post, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

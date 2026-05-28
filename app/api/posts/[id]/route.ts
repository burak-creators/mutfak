import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'
import { createSlug } from '@/lib/utils'

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  try {
    const post = await prisma.post.findUnique({ where: { id: params.id } })
    if (!post) return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 })
    return NextResponse.json(post)
  } catch {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  try {
    const body = await req.json()
    const { title, excerpt, content, coverImage, published, featured, slug: rawSlug } = body

    const existing = await prisma.post.findUnique({ where: { id: params.id } })
    if (!existing) return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 })

    let slug = rawSlug || createSlug(title || existing.title)
    if (slug !== existing.slug) {
      const conflict = await prisma.post.findUnique({ where: { slug } })
      if (conflict && conflict.id !== params.id) {
        slug = `${slug}-${Date.now()}`
      }
    }

    const post = await prisma.post.update({
      where: { id: params.id },
      data: {
        title: title ?? existing.title,
        slug,
        excerpt: excerpt ?? existing.excerpt,
        content: content ?? existing.content,
        coverImage: coverImage !== undefined ? coverImage : existing.coverImage,
        published: published !== undefined ? published : existing.published,
        featured: featured !== undefined ? featured : existing.featured,
      },
    })
    return NextResponse.json(post)
  } catch (err) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  try {
    await prisma.post.delete({ where: { id: params.id } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'
import { createSlug } from '@/lib/utils'

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const item = await prisma.portfolioItem.findUnique({ where: { id: params.id } })
  if (!item) return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 })
  return NextResponse.json(item)
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const body = await req.json()
  const existing = await prisma.portfolioItem.findUnique({ where: { id: params.id } })
  if (!existing) return NextResponse.json({ error: 'Bulunamadı' }, { status: 404 })

  let slug = body.slug || createSlug(body.title || existing.title)
  if (slug !== existing.slug) {
    const conflict = await prisma.portfolioItem.findUnique({ where: { slug } })
    if (conflict && conflict.id !== params.id) slug = `${slug}-${Date.now()}`
  }

  const item = await prisma.portfolioItem.update({
    where: { id: params.id },
    data: {
      title: body.title ?? existing.title,
      slug,
      description: body.description ?? existing.description,
      category: body.category ?? existing.category,
      coverImage: body.coverImage !== undefined ? body.coverImage : existing.coverImage,
      featured: body.featured !== undefined ? body.featured : existing.featured,
      published: body.published !== undefined ? body.published : existing.published,
    },
  })
  return NextResponse.json(item)
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  await prisma.portfolioItem.delete({ where: { id: params.id } })
  return NextResponse.json({ ok: true })
}

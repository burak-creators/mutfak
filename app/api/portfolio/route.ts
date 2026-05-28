import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'
import { createSlug } from '@/lib/utils'

export async function GET(req: NextRequest) {
  const session = await getSession()
  const { searchParams } = new URL(req.url)
  const all = searchParams.get('all') === 'true'
  const where = (!all || !session.isAdmin) ? { published: true } : {}
  const items = await prisma.portfolioItem.findMany({ where, orderBy: { createdAt: 'desc' } })
  return NextResponse.json(items)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const body = await req.json()
  const { title, description, category, coverImage, featured, published, slug: rawSlug } = body
  if (!title) return NextResponse.json({ error: 'Başlık gerekli' }, { status: 400 })

  const slugBase = rawSlug || createSlug(title)
  let slug = slugBase
  let i = 1
  while (await prisma.portfolioItem.findUnique({ where: { slug } })) {
    slug = `${slugBase}-${i++}`
  }

  const item = await prisma.portfolioItem.create({
    data: { title, slug, description: description || '', category: category || 'Genel', coverImage, featured: !!featured, published: !!published },
  })
  return NextResponse.json(item, { status: 201 })
}

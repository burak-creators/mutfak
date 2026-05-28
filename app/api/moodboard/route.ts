import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'

export async function GET() {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  const items = await prisma.moodboard.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(items)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  const body = await req.json()
  const item = await prisma.moodboard.create({
    data: { title: body.title || 'Yeni Not', content: body.content || '', color: body.color || '#FF4500' },
  })
  return NextResponse.json(item, { status: 201 })
}

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  const body = await req.json()
  const item = await prisma.moodboard.update({
    where: { id: params.id },
    data: { title: body.title, content: body.content, color: body.color },
  })
  return NextResponse.json(item)
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  await prisma.moodboard.delete({ where: { id: params.id } })
  return NextResponse.json({ ok: true })
}

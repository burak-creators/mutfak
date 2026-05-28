import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { read } = await req.json()
  const msg = await prisma.contactMessage.update({
    where: { id: params.id },
    data: { read: !!read },
  })
  return NextResponse.json(msg)
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })
  await prisma.contactMessage.delete({ where: { id: params.id } })
  return NextResponse.json({ ok: true })
}

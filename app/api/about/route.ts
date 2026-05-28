import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'

export async function GET() {
  const about = await prisma.aboutPage.findUnique({ where: { id: 1 } })
  return NextResponse.json(about || { content: '' })
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { content } = await req.json()
  const about = await prisma.aboutPage.upsert({
    where: { id: 1 },
    update: { content },
    create: { id: 1, content },
  })
  return NextResponse.json(about)
}

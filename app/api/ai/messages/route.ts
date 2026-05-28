import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'

export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const chatId = searchParams.get('chatId')
  if (!chatId) return NextResponse.json({ error: 'chatId gerekli' }, { status: 400 })

  const messages = await prisma.aIMessage.findMany({
    where: { chatId },
    orderBy: { createdAt: 'asc' },
  })
  return NextResponse.json(messages)
}

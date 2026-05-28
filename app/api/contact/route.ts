import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { sendEmail, contactFormEmailTemplate } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, subject, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Ad, email ve mesaj zorunludur.' }, { status: 400 })
    }

    // Save to DB
    await prisma.contactMessage.create({
      data: { name, email, subject: subject || 'Diğer', message, source: 'contact' },
    })

    // Try to send email notification
    const settings = await prisma.settings.findUnique({ where: { id: 1 } })
    if (settings?.contactEmail) {
      await sendEmail({
        to: settings.contactEmail,
        subject: `🍳 Yeni Mesaj: ${subject || 'İletişim Formu'} — ${name}`,
        html: contactFormEmailTemplate({ name, email, subject: subject || 'Diğer', message }),
      })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact error:', err)
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  // Admin only: get all messages
  const { getSession } = await import('@/lib/session')
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(messages)
}

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { sendEmail } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()
    if (!message?.trim()) return NextResponse.json({ error: 'Mesaj boş' }, { status: 400 })

    await prisma.contactMessage.create({
      data: {
        name: 'Chat Kullanıcısı',
        email: 'chat@mutfak.com',
        subject: 'Chat Mesajı',
        message: message.trim(),
        source: 'chat',
      },
    })

    const settings = await prisma.settings.findUnique({ where: { id: 1 } })
    if (settings?.contactEmail) {
      await sendEmail({
        to: settings.contactEmail,
        subject: `💬 Yeni Chat Mesajı`,
        html: `<div style="font-family:sans-serif;padding:20px;background:#0A0A0A;color:#F0EBE1;border-radius:12px">
          <h2 style="color:#FF4500">💬 Chat Widget Mesajı</h2>
          <p style="background:#1A1A1A;padding:12px;border-radius:8px;border-left:3px solid #FF4500">${message}</p>
          <p style="color:#888;font-size:12px">mutfakajans.com chat widget</p>
        </div>`,
      })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

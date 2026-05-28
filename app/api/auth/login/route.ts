import { NextRequest, NextResponse } from 'next/server'
import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/db'
import bcrypt from 'bcryptjs'
import { sessionOptions, type SessionData } from '@/lib/session'

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json()
    if (!password) {
      return NextResponse.json({ error: 'Şifre gerekli' }, { status: 400 })
    }

    const admin = await prisma.user.findFirst()
    if (!admin) {
      return NextResponse.json({ error: 'Admin bulunamadı' }, { status: 404 })
    }

    const valid = await bcrypt.compare(password, admin.password)
    if (!valid) {
      return NextResponse.json({ error: 'Geçersiz şifre' }, { status: 401 })
    }

    const session = await getIronSession<SessionData>(await cookies(), sessionOptions)
    session.isAdmin = true
    session.userId = admin.id
    await session.save()

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Login error:', err)
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

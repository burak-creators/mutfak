import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'

export async function GET() {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } })
  return NextResponse.json(settings || {})
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  const body = await req.json()
  const settings = await prisma.settings.upsert({
    where: { id: 1 },
    update: {
      siteTitle: body.siteTitle,
      contactEmail: body.contactEmail,
      contactPhone: body.contactPhone,
      contactAddress: body.contactAddress,
      seoDescription: body.seoDescription,
    },
    create: {
      id: 1,
      siteTitle: body.siteTitle || 'Mutfak Dijital Ajans',
      contactEmail: body.contactEmail,
      contactPhone: body.contactPhone,
      contactAddress: body.contactAddress,
      seoDescription: body.seoDescription,
    },
  })
  return NextResponse.json(settings)
}

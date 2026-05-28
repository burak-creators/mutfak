import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const brands = await prisma.aIBrand.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(brands)
}

export async function POST(req: NextRequest) {
  try {
    const { name, website, description, industry, notes } = await req.json()
    const brand = await prisma.aIBrand.upsert({
      where: { name },
      update: { website, description, industry, notes },
      create: { name, website, description, industry, notes },
    })
    return NextResponse.json(brand)
  } catch (err) {
    console.error('Brand error:', err)
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json()
    await prisma.aIBrand.delete({ where: { id } })
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
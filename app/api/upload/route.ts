import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
const MAX_SIZE = 5 * 1024 * 1024 // 5MB

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session.isAdmin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 })

  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    if (!file) return NextResponse.json({ error: 'Dosya bulunamadı' }, { status: 400 })
    if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: 'Desteklenmeyen dosya türü' }, { status: 400 })
    if (file.size > MAX_SIZE) return NextResponse.json({ error: 'Dosya 5MB sınırını aşıyor' }, { status: 400 })

    const buffer = Buffer.from(await file.arrayBuffer())
    const base64 = `data:${file.type};base64,${buffer.toString('base64')}`

    // Cloudinary upload
    const cloudName = process.env.CLOUDINARY_CLOUD_NAME
    const apiKey = process.env.CLOUDINARY_API_KEY
    const apiSecret = process.env.CLOUDINARY_API_SECRET

    if (!cloudName || !apiKey || !apiSecret) {
      return NextResponse.json({ error: 'Cloudinary yapılandırılmamış' }, { status: 500 })
    }

    const timestamp = Math.round(Date.now() / 1000)
    const crypto = await import('crypto')
    const signature = crypto
      .createHash('sha1')
      .update(`folder=mutfak&timestamp=${timestamp}${apiSecret}`)
      .digest('hex')

    const fd = new FormData()
    fd.append('file', base64)
    fd.append('api_key', apiKey)
    fd.append('timestamp', timestamp.toString())
    fd.append('signature', signature)
    fd.append('folder', 'mutfak')

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: fd,
    })

    const data = await res.json()
    if (!res.ok) return NextResponse.json({ error: data.error?.message || 'Cloudinary hatası' }, { status: 500 })

    return NextResponse.json({ url: data.secure_url, filename: data.public_id })
  } catch (err) {
    console.error('Upload error:', err)
    return NextResponse.json({ error: 'Yükleme hatası' }, { status: 500 })
  }
}

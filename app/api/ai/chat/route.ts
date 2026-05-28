import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { groq } from '@/lib/gemini'

export async function POST(req: NextRequest) {
  try {
    const { chatId, message, profileId } = await req.json()

    let chat
    if (chatId) {
      chat = await prisma.aIChat.findUnique({ where: { id: chatId }, include: { messages: true } })
    } else {
      chat = await prisma.aIChat.create({
        data: { profileId, title: message.slice(0, 50) },
        include: { messages: true }
      })
    }

    if (!chat) return NextResponse.json({ error: 'Sohbet bulunamadı' }, { status: 404 })

    // Keyword bazlı RAG
    const brands = await prisma.aIBrand.findMany()
    let brandContext = ''
    if (brands.length > 0) {
      const msgLower = message.toLowerCase()
      const relevant = brands.filter(b =>
        msgLower.includes(b.name.toLowerCase()) ||
        (b.description && b.description.toLowerCase().split(' ').some(word =>
          word.length > 4 && msgLower.includes(word)
        ))
      ).slice(0, 3)

      if (relevant.length > 0) {
        brandContext = '\n\nİlgili marka bilgileri:\n' + relevant.map(b =>
          `- ${b.name}: ${b.description}`
        ).join('\n')
      }
    }

    const profile = await prisma.aIProfile.findUnique({ where: { id: profileId } })
    if (!profile) return NextResponse.json({ error: 'Profil bulunamadı' }, { status: 404 })

    const systemPrompt = profile.systemPrompt + brandContext

    const history = chat.messages.map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user' as 'user' | 'assistant',
      content: m.content
    }))

    await prisma.aIMessage.create({
      data: { chatId: chat.id, role: 'user', content: message }
    })

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        ...history,
        { role: 'user', content: message }
      ],
      max_tokens: 1024,
    })

    const response = completion.choices[0].message.content || ''

    await prisma.aIMessage.create({
      data: { chatId: chat.id, role: 'assistant', content: response }
    })

    return NextResponse.json({ chatId: chat.id, message: response })
  } catch (err) {
    console.error('AI chat error:', err)
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 })
  }
}
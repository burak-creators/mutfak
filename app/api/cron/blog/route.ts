import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { groq } from '@/lib/gemini'

const TOPICS = [
  'Sosyal medya yönetimi nedir? Kapsamlı rehber',
  'Instagram algoritması nasıl çalışır? 2025 güncel bilgi',
  'İçerik pazarlaması stratejisi nasıl oluşturulur?',
  'Marka kimliği oluşturma: Adım adım rehber',
  'Dijital pazarlama nedir? Temel kavramlar',
  'SEO ve sosyal medya entegrasyonu nasıl yapılır?',
  'E-ticaret için sosyal medya stratejisi',
  'Influencer pazarlaması: Başlangıç rehberi',
  'Sosyal medya reklamcılığı: Facebook ve Instagram',
  'İçerik takvimi nasıl hazırlanır?',
  'Hedef kitle analizi nasıl yapılır?',
  'Marka bilinirliği artırma yöntemleri',
  'Video pazarlama trendleri 2025',
  'LinkedIn pazarlaması: B2B stratejileri',
  'TikTok pazarlaması: İşletmeler için rehber',
  'Sosyal medya krizi yönetimi',
  'Email pazarlaması ve sosyal medya entegrasyonu',
  'Kullanıcı tarafından oluşturulan içerik (UGC) stratejisi',
  'Hashtag stratejisi: Doğru hashtag kullanımı',
  'Sosyal medya analitiği ve raporlama',
  'Reels ve kısa video içerik stratejisi',
  'Mikro influencer pazarlaması neden etkili?',
  'Organik sosyal medya büyümesi nasıl sağlanır?',
  'Pinterest pazarlaması: Görsel içerik stratejisi',
  'Sosyal medyada müşteri hizmetleri',
  'Rakip analizi nasıl yapılır?',
  'Sosyal medya bütçesi planlama rehberi',
  'Çapraz platform sosyal medya stratejisi',
  'Marka sesi ve ton oluşturma',
  'Sosyal medyada A/B testi nasıl yapılır?',
  'Sezonluk içerik planlaması ve özel günler',
  'Sosyal medya için görsel tasarım ipuçları',
  'Community management nedir ve nasıl yapılır?',
  'Sosyal ticaret: Instagram ve TikTok alışverişi',
  'Podcast pazarlaması ve sosyal medya',
  'Nano influencer ile çalışmanın avantajları',
  'Sosyal medyada hikaye anlatıcılığı (storytelling)',
  'Veri odaklı sosyal medya stratejisi',
  'Sürdürülebilir marka iletişimi nasıl yapılır?',
  'Sosyal medyada kişisel marka oluşturma',
]

const UNSPLASH_QUERIES = [
  'social media marketing',
  'digital marketing',
  'content creation',
  'branding design',
  'instagram marketing',
  'analytics dashboard',
  'influencer marketing',
  'ecommerce business',
  'linkedin office',
  'creative agency workspace',
  'video production',
  'email marketing',
  'teamwork collaboration',
  'brand identity',
  'marketing strategy',
]

async function getUnsplashImage(query: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&orientation=landscape`,
      {
        headers: {
          Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
        },
      }
    )
    const data = await res.json()
    return data.urls?.regular || null
  } catch {
    return null
  }
}

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    // Son 10 yazının konusunu al, tekrar etme
    const recentPosts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: { title: true }
    })
    const recentTitles = recentPosts.map(p => p.title)
    const availableTopics = TOPICS.filter(t => !recentTitles.includes(t))
    const topicPool = availableTopics.length > 0 ? availableTopics : TOPICS
    const index = Math.floor(Math.random() * topicPool.length)
    const topic = topicPool[index]
    const unsplashQuery = UNSPLASH_QUERIES[index % UNSPLASH_QUERIES.length]

    // Görsel ve yazıyı paralel üret
    const [completion, coverImage, inlineImage1, inlineImage2] = await Promise.all([
      groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `Sen "Mutfak" adlı butik dijital ajansın içerik yazarısın. 
            Türkçe, akıcı, SEO uyumlu ve profesyonel blog yazıları yazıyorsun.
            Yazıların hem bilgilendirici hem de ajansın dijital pazarlama uzmanlığını yansıtıyor.
            HTML formatında yaz. Şu tagları kullan:
            - Bölüm başlıkları için <h2>
            - Alt başlıklar için <h3>  
            - Paragraflar için <p>
            - Listeler için <ul> ve <li>
            - Önemli noktalar için <strong>
            Yazının ortasına ve sonuna [GÖRSEL_1] ve [GÖRSEL_2] placeholder'larını ekle, oraya görsel gelecek.`
          },
          {
            role: 'user',
            content: `"${topic}" konusunda yaklaşık 800 kelimelik SEO uyumlu bir blog yazısı yaz. 
            Alt başlıklar ekle, somut örnekler ver, madde listeleri kullan, 
            okuyucuya uygulanabilir tavsiyeler sun. 
            Yazının ortasında [GÖRSEL_1], sonuna yakın [GÖRSEL_2] placeholder'ı ekle.`
          }
        ],
        max_tokens: 3000,
      }),
      getUnsplashImage(unsplashQuery),
      getUnsplashImage(unsplashQuery + ' team'),
      getUnsplashImage(unsplashQuery + ' office'),
    ])

    let content = completion.choices[0].message.content || ''

    // Placeholder'ları gerçek görsellerle değiştir
    if (inlineImage1) {
      content = content.replace(
        '[GÖRSEL_1]',
        `<img src="${inlineImage1}" alt="${topic}" style="width:100%;border-radius:12px;margin:24px 0;" />`
      )
    } else {
      content = content.replace('[GÖRSEL_1]', '')
    }

    if (inlineImage2) {
      content = content.replace(
        '[GÖRSEL_2]',
        `<img src="${inlineImage2}" alt="${topic}" style="width:100%;border-radius:12px;margin:24px 0;" />`
      )
    } else {
      content = content.replace('[GÖRSEL_2]', '')
    }

    const slug = topic
      .toLowerCase()
      .replace(/[çğıöşü]/g, c => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }[c] || c))
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 60) + '-' + Date.now()

    await prisma.post.create({
      data: {
        title: topic,
        slug,
        content,
        excerpt: `${topic} hakkında kapsamlı rehber. Mutfak Dijital Ajans uzmanları tarafından hazırlandı.`,
        published: true,
        featured: false,
        coverImage: coverImage || null,
      }
    })

    return NextResponse.json({ ok: true, topic, coverImage })
  } catch (err) {
    console.error('Cron blog error:', err)
    return NextResponse.json({ error: 'Hata oluştu' }, { status: 500 })
  }
}
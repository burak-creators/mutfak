import slugify from 'slugify'

export function createSlug(text: string): string {
  return slugify(text, {
    lower: true,
    strict: true,
    locale: 'tr',
    trim: true,
  })
}

export function formatDate(date: Date | string, locale = 'tr-TR'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function truncate(text: string, length = 150): string {
  if (text.length <= length) return text
  return text.slice(0, length).trim() + '...'
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '')
}

export function readingTime(text: string): number {
  const wordsPerMinute = 200
  const words = stripHtml(text).split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

export const SERVICES = [
  {
    id: 'sosyal-medya',
    title: 'Sosyal Medya Yönetimi',
    emoji: '📱',
    short: 'Markanızın sosyal medya varlığını stratejik olarak yönetiyoruz.',
    description: 'Instagram, TikTok, LinkedIn ve Twitter gibi platformlarda markanızı doğru sesle, doğru zamanda konumlandırıyoruz. İçerik takvimi, topluluk yönetimi ve kriz iletişimi dahil.',
    tags: ['Instagram', 'TikTok', 'LinkedIn', 'Twitter', 'Analitik'],
  },
  {
    id: 'icerik-stratejisi',
    title: 'İçerik Stratejisi',
    emoji: '🧠',
    short: 'Hedef kitlenize ulaşan, akılda kalan içerikler tasarlıyoruz.',
    description: 'Marka sesinizi belirliyor, editoryal takvim oluşturuyor ve her platformun dinamiklerine özel içerik formatları geliştiriyoruz. SEO odaklı blog yazıları, video scriptler, infografikler.',
    tags: ['Editoryal Takvim', 'SEO', 'Copywriting', 'Video Script'],
  },
  {
    id: 'kreatif-danismanlik',
    title: 'Kreatif Danışmanlık',
    emoji: '✨',
    short: 'Markanızın görsel kimliğini ve sesini şekillendiriyoruz.',
    description: 'Brand positioning, görsel kimlik rehberleri, kampanya konseptleri. Ürününüz iyi ama anlatamıyor musunuz? Biz tam da bu noktada devreye giriyoruz.',
    tags: ['Marka Kimliği', 'Kampanya Konsepti', 'Görsel Yön', 'Strateji'],
  },
  {
    id: 'influencer-marketing',
    title: 'Influencer Marketing',
    emoji: '🤝',
    short: 'Doğru içerik üreticileriyle markanızı büyütüyoruz.',
    description: 'Mikro ve makro influencer araştırması, brief hazırlama, kampanya yönetimi ve performans takibi. Sahte takipçi dedektörümüz garantili 🔍',
    tags: ['Mikro Influencer', 'Kampanya Yönetimi', 'ROI Takibi'],
  },
]

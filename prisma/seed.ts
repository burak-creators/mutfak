import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('brandnazmutfakburak', 12)
  
  const admin = await prisma.user.upsert({
    where: { username: 'admin' },
    update: { password: hashedPassword },
    create: {
      username: 'admin',
      password: hashedPassword,
    },
  })
  console.log('✅ Admin user created:', admin.username)

  // Create default settings
  await prisma.settings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      siteTitle: 'Mutfak Dijital Ajans',
      contactEmail: 'merhaba@mutfakajans.com',
      contactPhone: '+90 555 000 0000',
      contactAddress: 'İzmir, Türkiye',
      seoDescription: 'Dijitalin mutfağında lezzetli işler yapıyoruz. Sosyal medya yönetimi, içerik stratejisi ve kreatif danışmanlık.',
    },
  })
  console.log('✅ Default settings created')

  // Create about page content
  await prisma.aboutPage.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      content: `<h2>Merhaba, biz Mutfak! 🍳</h2>
<p>Her büyük markanın arkasında güçlü bir dijital strateji vardır. Biz o stratejinin mutfağıyız — içerikleri hazırlayan, tarifi belirleyen, lezzeti yaratan ekibiz.</p>
<h3>Vizyonumuz</h3>
<p>Dijital dünyada özgün, cesur ve ölçülebilir içerikler üretmek. Markaların sadece görünmesini değil, hissedilmesini sağlamak.</p>
<h3>Misyonumuz</h3>
<p>Her müşterimizin dijital kimliğini özgün bir sesle inşa etmek, stratejik içerik planlamalarıyla onları rakiplerinin bir adım önüne taşımak.</p>
<h3>Hikayemiz</h3>
<p>Mutfak, iki yaratıcı zihnin dijital dünyaya olan tutkusundan doğdu. Ajans ortamlarında biriktirdiğimiz deneyimi, butik ve kişisel bir hizmet anlayışıyla harmanlayarak kendi mutfağımızı kurduk.</p>
<p>Az müşteri, çok özen — bu bizim tarifimiz.</p>`,
    },
  })
  console.log('✅ About page content created')

  // Sample blog posts
  for (const post of [
    {
      id: 'post-1',
      title: 'Sosyal Medya Algoritmalarını Kendi Lehinize Kullanmanın 5 Yolu',
      slug: 'sosyal-medya-algoritmalarini-kullanmak',
      excerpt: 'Algoritmalar düşman değil, doğru kullanıldığında en güçlü müttefikiniz olabilir. İşte bilmeniz gerekenler.',
      content: '<p>Sosyal medya algoritmaları sürekli değişiyor, ama temel prensipler her zaman aynı kalıyor...</p><h2>1. Tutarlılık Her Şeyden Önce Gelir</h2><p>Algoritmalar düzenli içerik üreticilerini sever. Haftada 3 iyi içerik, günde 1 vasat içerikten çok daha değerlidir.</p><h2>2. Etkileşim Süresi En Önemli Metrik</h2><p>Kullanıcıların içeriğinizde ne kadar kaldığı, kaç kişiye ulaşacağınızı doğrudan etkiler.</p>',
      published: true, featured: true, viewCount: 342,
    },
    {
      id: 'post-2',
      title: "2024'te İçerik Stratejisi Nasıl Olmalı?",
      slug: '2024-icerik-stratejisi',
      excerpt: 'Yapay zeka araçlarının yükselişiyle birlikte içerik dünyası köklü bir dönüşüm geçiriyor. Peki markalar nasıl adapte olmalı?',
      content: '<p>2024 yılında içerik pazarlaması, yapay zeka ve otantiklik arasındaki ince çizgide dans ediyor...</p>',
      published: true, featured: false, viewCount: 218,
    },
    {
      id: 'post-3',
      title: 'Küçük Bütçeyle Büyük Etki: Mikro-Influencer Rehberi',
      slug: 'mikro-influencer-rehberi',
      excerpt: 'Milyonlarca takipçi yerine binlerce gerçek hayran. Mikro-influencer pazarlaması neden büyük markalar için bile daha etkili?',
      content: "<p>Mikro-influencer'lar, niche kitleleriyle konuşan, güvenilirliği yüksek içerik üreticileridir...</p>",
      published: true, featured: false, viewCount: 187,
    },
  ]) {
    await prisma.post.upsert({
      where: { id: post.id },
      update: {},
      create: post,
    })
  }
  console.log('✅ Sample blog posts created')

  // Sample portfolio items
  for (const item of [
    {
      id: 'portfolio-1',
      title: 'Kafe Zinciri Sosyal Medya Yönetimi',
      slug: 'kafe-zinciri-sosyal-medya',
      description: "<p>İstanbul'da 12 şubesi bulunan bir kafe zinciri için 6 aylık sosyal medya yönetimi projesi. %340 organik büyüme sağlandı.</p>",
      category: 'Sosyal Medya', featured: true, published: true,
    },
    {
      id: 'portfolio-2',
      title: 'Moda Markası İçerik Stratejisi',
      slug: 'moda-markasi-icerik-stratejisi',
      description: '<p>Yerli bir moda markası için yıllık içerik stratejisi ve editoryal takvim oluşturuldu.</p>',
      category: 'İçerik Stratejisi', featured: true, published: true,
    },
  ]) {
    await prisma.portfolioItem.upsert({
      where: { id: item.id },
      update: {},
      create: item,
    })
  }
  console.log('✅ Sample portfolio items created')

  // Sample moodboard
  for (const mood of [
    {
      id: 'mood-1',
      title: 'Q2 Kampanya Fikirleri',
      content: '- Bahar temalı içerikler\n- Renk paleti: Pastel + Canlı aksanlar\n- Trend: "Raw" estetik\n- Referans: @account1, @account2',
      color: '#FF4500',
    },
    {
      id: 'mood-2',
      title: 'Video İçerik Trendleri',
      content: '- Dikey video dominansı devam ediyor\n- 15-30 saniye sweet spot\n- Subtitles zorunlu hale geldi\n- Native feel, polished değil',
      color: '#0066FF',
    },
  ]) {
    await prisma.moodboard.upsert({
      where: { id: mood.id },
      update: {},
      create: mood,
    })
  }
  console.log('✅ Sample moodboard items created')

  console.log('\n🎉 Database seeded successfully!')
  console.log('👤 Admin credentials:')
  console.log('   Username: admin')
  console.log('   Password: brandnazmutfakburak')
  console.log('\n🔑 Easter Egg: Type M-U-T-F-A-K on any page to open admin login')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

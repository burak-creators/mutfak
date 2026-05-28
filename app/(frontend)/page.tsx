import Link from 'next/link'
import Image from 'next/image'
import { prisma } from '@/lib/db'
import { formatDate } from '@/lib/utils'
import { SERVICES } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mutfak Dijital Ajans — Dijitalin Mutfağında Lezzetli İşler',
  description: 'Sosyal medya yönetimi, içerik stratejisi ve kreatif danışmanlık hizmetleri.',
}

export const revalidate = 60

async function getData() {
  const [featuredPortfolio, latestPosts] = await Promise.all([
    prisma.portfolioItem.findMany({
      where: { featured: true, published: true },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.post.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
      select: { id: true, title: true, slug: true, excerpt: true, coverImage: true, createdAt: true },
    }),
  ])
  return { featuredPortfolio, latestPosts }
}

export default async function HomePage() {
  const { featuredPortfolio, latestPosts } = await getData()

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px]" />
          <div className="absolute -bottom-20 -left-40 w-[400px] h-[400px] rounded-full bg-accent/3 blur-[100px]" />
          {/* Grid lines */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(240,235,225,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(240,235,225,0.02) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }} />
        </div>

        <div className="page-container w-full py-24">
          <div className="max-w-5xl">
            <div className="flex items-center gap-3 mb-8 animate-fade-in">
              <span className="section-label">Dijital Ajans</span>
              <span className="w-8 h-px bg-accent" />
              <span className="text-xs font-mono text-fg-muted">İzmir, TR</span>
            </div>

            <h1
              className="text-6xl sm:text-7xl lg:text-[96px] xl:text-[112px] font-display font-black tracking-tighter leading-[0.9] mb-8"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="block text-fg">Dijitalin</span>
              <span className="block text-fg">Mutfağında</span>
              <span className="block text-accent">Lezzetli</span>
              <span className="block text-fg">İşler. 🍳</span>
            </h1>

            <p className="text-lg sm:text-xl text-fg-muted leading-relaxed max-w-2xl mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Markanızın dijital kimliğini inşa ediyoruz. Sosyal medya stratejisinden içerik üretimine,
              kreatif danışmanlıktan influencer pazarlamasına — her şey özenle pişiyor.
            </p>

            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <Link href="/contact" className="btn-primary text-base px-8 py-4">
                Beraber Çalışalım →
              </Link>
              <Link href="/work" className="btn-secondary text-base px-8 py-4">
                İşlerimize Bak
              </Link>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
            <span className="text-xs font-mono text-fg-muted tracking-widest uppercase">Aşağı kaydır</span>
            <div className="w-px h-12 bg-gradient-to-b from-fg-muted to-transparent" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 border-t border-border">
        <div className="page-container">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="section-label mb-3">Ne Yapıyoruz</p>
              <h2 className="text-4xl lg:text-5xl font-display font-black tracking-tighter text-fg">
                Hizmetlerimiz
              </h2>
            </div>
            <Link href="/services" className="hidden sm:inline-flex btn-ghost">
              Tümünü Gör →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICES.map((s, i) => (
              <div
                key={s.id}
                className="group card p-6 hover:border-accent/30 cursor-default"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="text-4xl mb-4">{s.emoji}</div>
                <h3 className="font-display font-bold text-lg text-fg mb-2 group-hover:text-accent transition-colors">
                  {s.title}
                </h3>
                <p className="text-fg-muted text-sm leading-relaxed">{s.short}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-xs font-mono bg-bg-tertiary text-fg-muted px-2 py-0.5 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO — only shown if items exist */}
      {featuredPortfolio.length > 0 && (
        <section className="py-24 border-t border-border">
          <div className="page-container">
            <div className="flex items-end justify-between mb-16">
              <div>
                <p className="section-label mb-3">Seçilmiş Çalışmalar</p>
                <h2 className="text-4xl lg:text-5xl font-display font-black tracking-tighter text-fg">
                  Öne Çıkan<br />İşlerimiz
                </h2>
              </div>
              <Link href="/work" className="hidden sm:inline-flex btn-ghost">
                Tüm İşleri Gör →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredPortfolio.map((item) => (
                <Link
                  key={item.id}
                  href={`/work/${item.slug}`}
                  className="group relative card aspect-[4/3] overflow-hidden bg-bg-tertiary"
                >
                  {item.coverImage ? (
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-bg-tertiary to-bg-secondary flex items-center justify-center text-6xl opacity-30">
                      🍳
                    </div>
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <p className="text-xs font-mono text-accent mb-1">{item.category}</p>
                      <h3 className="text-xl font-display font-bold text-white">{item.title}</h3>
                    </div>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-mono bg-black/60 backdrop-blur-sm text-fg-muted px-2 py-1 rounded-lg">
                      {item.category}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 sm:hidden">
              <Link href="/work" className="btn-secondary w-full justify-center">
                Tüm İşleri Gör →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* BLOG PREVIEW */}
      {latestPosts.length > 0 && (
        <section className="py-24 border-t border-border">
          <div className="page-container">
            <div className="flex items-end justify-between mb-16">
              <div>
                <p className="section-label mb-3">Mutfaktan Yazılar</p>
                <h2 className="text-4xl lg:text-5xl font-display font-black tracking-tighter text-fg">
                  Son Yazılar
                </h2>
              </div>
              <Link href="/blog" className="hidden sm:inline-flex btn-ghost">
                Tüm Yazılar →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestPosts.map((post, i) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group card hover:border-accent/20"
                >
                  {post.coverImage && (
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className={`p-6 ${!post.coverImage && i === 0 ? 'pt-8' : ''}`}>
                    <p className="text-xs font-mono text-fg-muted mb-3">
                      {formatDate(post.createdAt)}
                    </p>
                    <h3 className="font-display font-bold text-lg text-fg leading-tight mb-3 group-hover:text-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-fg-muted text-sm leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-4 text-xs font-mono text-accent">
                      Oku <span>→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 sm:hidden">
              <Link href="/blog" className="btn-secondary w-full justify-center">
                Tüm Yazılar →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA BANNER */}
      <section className="py-24 border-t border-border">
        <div className="page-container">
          <div className="bg-accent/5 border border-accent/20 rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-accent/10 blur-[80px] rounded-full" />
            </div>
            <p className="section-label mb-4 relative">Hazır mısın?</p>
            <h2 className="text-4xl lg:text-6xl font-display font-black tracking-tighter text-fg mb-6 relative">
              Markanızın tarifini<br />birlikte yazalım.
            </h2>
            <p className="text-fg-muted text-lg mb-10 max-w-lg mx-auto relative">
              Ücretsiz keşif görüşmesi için hemen iletişime geçin.
            </p>
            <Link href="/contact" className="btn-primary text-base px-10 py-4 relative">
              Teklif Al, Bedava! →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

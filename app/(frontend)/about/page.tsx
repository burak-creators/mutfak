import { prisma } from '@/lib/db'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description: 'Mutfak Dijital Ajans — Kimiz, ne yapıyoruz, neden varız.',
}

export const revalidate = 60

export default async function AboutPage() {
  const about = await prisma.aboutPage.findUnique({ where: { id: 1 } })

  return (
    <div className="pt-24">
      <section className="py-20 border-b border-border">
        <div className="page-container">
          <p className="section-label mb-4">Biz Kimiz</p>
          <h1 className="text-5xl lg:text-7xl font-display font-black tracking-tighter text-fg">
            Hakkımızda
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Content */}
            <div className="lg:col-span-7">
              <div
                className="tiptap-content"
                dangerouslySetInnerHTML={{ __html: about?.content || '<p>İçerik yakında eklenecek.</p>' }}
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="card p-6">
                <div className="text-4xl mb-4">🍳</div>
                <p className="text-xs font-mono text-accent mb-2">Ekibimiz</p>
                <p className="font-display font-bold text-xl text-fg mb-2">Butik & Özenli</p>
                <p className="text-fg-muted text-sm leading-relaxed">
                  2 kişilik küçük bir ekibiz. Az müşteri, çok özen — bu bizim tarifimiz.
                  Her projemize kendi markamızmış gibi yaklaşıyoruz.
                </p>
              </div>

              <div className="card p-6">
                <div className="text-4xl mb-4">📍</div>
                <p className="text-xs font-mono text-accent mb-2">Nereden</p>
                <p className="font-display font-bold text-xl text-fg mb-2">İzmir, Türkiye</p>
                <p className="text-fg-muted text-sm leading-relaxed">
                  İzmir merkezli çalışıyoruz ama müşterilerimiz Türkiye&apos;nin her yerinden.
                </p>
              </div>

              <div className="card p-6">
                <div className="text-4xl mb-4">✨</div>
                <p className="text-xs font-mono text-accent mb-2">Uzmanlık</p>
                <p className="font-display font-bold text-xl text-fg mb-2">Dijital & Sosyal</p>
                <p className="text-fg-muted text-sm leading-relaxed">
                  Sosyal medya yönetimi, içerik stratejisi ve kreatif danışmanlık.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

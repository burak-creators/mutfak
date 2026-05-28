import { prisma } from '@/lib/db'
import PortfolioGrid from '@/components/frontend/PortfolioGrid'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'İşlerimiz',
  description: 'Mutfak\'ın portföyü — markalar için ürettiğimiz dijital çalışmalar.',
}

export const revalidate = 60

export default async function WorkPage() {
  const items = await prisma.portfolioItem.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
  })

  const categories = ['Hepsi', ...Array.from(new Set(items.map(i => i.category)))]

  return (
    <div className="pt-24">
      <section className="py-20 border-b border-border">
        <div className="page-container">
          <p className="section-label mb-4">Portföy</p>
          <h1 className="text-5xl lg:text-7xl font-display font-black tracking-tighter text-fg mb-6">
            İşlerimiz
          </h1>
          <p className="text-xl text-fg-muted max-w-xl leading-relaxed">
            Markalar için pişirdiğimiz lezzetli projeler.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="page-container">
          <PortfolioGrid items={items} categories={categories} />
        </div>
      </section>
    </div>
  )
}

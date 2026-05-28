import { SERVICES } from '@/lib/utils'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hizmetler',
  description: 'Mutfak\'ın sunduğu dijital hizmetler: sosyal medya yönetimi, içerik stratejisi, kreatif danışmanlık ve influencer marketing.',
}

export default function ServicesPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 border-b border-border">
        <div className="page-container">
          <p className="section-label mb-4">Ne Sunuyoruz</p>
          <h1 className="text-5xl lg:text-7xl font-display font-black tracking-tighter text-fg mb-6 max-w-3xl">
            Dijital Mutfağımızın<br />
            <span className="text-accent">Menüsü</span>
          </h1>
          <p className="text-xl text-fg-muted max-w-2xl leading-relaxed">
            Her hizmet, markanızın ihtiyacına göre özelleştirilir.
            Standart paket yok, her tarif size özgün.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="page-container space-y-6">
          {SERVICES.map((s, i) => (
            <div
              key={s.id}
              className="group card p-8 lg:p-12 flex flex-col lg:flex-row gap-8 lg:gap-16 hover:border-accent/20"
            >
              <div className="shrink-0 flex items-start gap-6">
                <div className="text-5xl">{s.emoji}</div>
                <div className="lg:hidden">
                  <span className="text-xs font-mono text-fg-subtle">0{i + 1}</span>
                </div>
              </div>
              <div className="hidden lg:block w-px bg-border self-stretch" />
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <span className="hidden lg:block text-xs font-mono text-fg-subtle">0{i + 1}</span>
                  <h2 className="text-2xl lg:text-3xl font-display font-bold text-fg group-hover:text-accent transition-colors">
                    {s.title}
                  </h2>
                </div>
                <p className="text-fg-muted leading-relaxed mb-6 max-w-2xl">
                  {s.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-sm font-mono bg-bg-tertiary text-fg-muted px-3 py-1 rounded-lg border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-border">
        <div className="page-container text-center">
          <h2 className="text-4xl lg:text-5xl font-display font-black tracking-tighter text-fg mb-6">
            Hangi hizmeti arıyorsunuz?
          </h2>
          <p className="text-fg-muted text-lg mb-8">
            Hatta bunların bir karışımı da olabilir — biz esnekiz. 🧑‍🍳
          </p>
          <Link href="/contact" className="btn-primary text-base px-10 py-4">
            Konuşalım →
          </Link>
        </div>
      </section>
    </div>
  )
}

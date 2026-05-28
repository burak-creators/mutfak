import { prisma } from '@/lib/db'
import ContactForm from '@/components/frontend/ContactForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'İletişim',
  description: 'Mutfak ile iletişime geçin. Proje teklifi, iş birliği veya sorularınız için biz buradayız.',
}

export const revalidate = 60

export default async function ContactPage() {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } })

  const contactFields = [
    settings?.contactEmail && {
      icon: '✉️',
      label: 'E-posta',
      value: settings.contactEmail,
      href: `mailto:${settings.contactEmail}`,
    },
    settings?.contactPhone && {
      icon: '📞',
      label: 'Telefon',
      value: settings.contactPhone,
      href: `tel:${settings.contactPhone.replace(/\s/g, '')}`,
    },
    settings?.contactAddress && {
      icon: '📍',
      label: 'Adres',
      value: settings.contactAddress,
      href: null,
    },
  ].filter(Boolean) as { icon: string; label: string; value: string; href: string | null }[]

  return (
    <div className="pt-24">
      <section className="py-20 border-b border-border">
        <div className="page-container">
          <p className="section-label mb-4">Hadi Tanışalım</p>
          <h1 className="text-5xl lg:text-7xl font-display font-black tracking-tighter text-fg mb-6">
            İletişime Geç
          </h1>
          <p className="text-xl text-fg-muted max-w-xl leading-relaxed">
            Bir fikrin mi var? Çalışmak mı istiyorsun? Ya da sadece merhaba demek mi? Hepsi geçerli. 👋
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="page-container grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          {/* Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <p className="section-label mb-6">İletişim Bilgileri</p>
              <div className="space-y-4">
                {contactFields.map((field, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-bg-secondary border border-border rounded-2xl">
                    <span className="text-2xl shrink-0">{field.icon}</span>
                    <div>
                      <p className="text-xs font-mono text-fg-muted mb-1">{field.label}</p>
                      {field.href ? (
                        <a href={field.href} className="text-fg hover:text-accent transition-colors text-sm">
                          {field.value}
                        </a>
                      ) : (
                        <p className="text-fg text-sm whitespace-pre-wrap">{field.value}</p>
                      )}
                    </div>
                  </div>
                ))}

                {contactFields.length === 0 && (
                  <p className="text-fg-muted text-sm">İletişim bilgileri yakında eklenecek.</p>
                )}
              </div>
            </div>

            <div className="p-6 bg-accent/5 border border-accent/20 rounded-2xl">
              <p className="text-2xl mb-3">⚡</p>
              <p className="font-display font-bold text-fg mb-2">Hızlı Yanıt</p>
              <p className="text-fg-muted text-sm leading-relaxed">
                Mesajlara genellikle 24 saat içinde yanıt veriyoruz.
                Acil durumlarda telefonu tercih edin.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

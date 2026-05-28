'use client'

import Link from 'next/link'

const NAV = [
  { href: '/services', label: 'Hizmetler' },
  { href: '/work', label: 'İşlerimiz' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'Hakkımızda' },
  { href: '/contact', label: 'İletişim' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
              <span className="text-3xl font-display font-black tracking-tighter text-fg group-hover:text-accent transition-colors">
                mutfak
              </span>
              <span className="w-2 h-2 rounded-full bg-accent" />
            </Link>
            <p className="text-fg-muted text-sm leading-relaxed max-w-xs">
              Dijitalin mutfağında lezzetli işler yapıyoruz. 🍳
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="section-label mb-4">Sayfalar</p>
            <nav className="flex flex-col gap-2">
              {NAV.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-fg-muted text-sm hover:text-fg transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* CTA */}
          <div>
            <p className="section-label mb-4">Çalışalım mı?</p>
            <p className="text-fg-muted text-sm mb-6 leading-relaxed">
              Markanız için lezzetli bir strateji pişirelim.
            </p>
            <Link href="/contact" className="btn-primary text-sm">
              Teklif Al →
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-fg-subtle text-xs font-mono">
            © {year} Mutfak Dijital Ajans. Tüm hakları saklıdır.
          </p>
          <p className="text-fg-subtle text-xs font-mono">
            Aşkla yapıldı 🧡 İzmir
          </p>
        </div>
      </div>
    </footer>
  )
}

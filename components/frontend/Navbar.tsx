'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { href: '/services', label: 'Hizmetler' },
  { href: '/work', label: 'İşlerimiz' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'Hakkımızda' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const dark = saved ? saved === 'dark' : true
    setIsDark(dark)
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.classList.toggle('light', !dark)
  }, [])

  const toggleTheme = () => {
    const newDark = !isDark
    setIsDark(newDark)
    localStorage.setItem('theme', newDark ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', newDark)
    document.documentElement.classList.toggle('light', !newDark)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg/90 backdrop-blur-xl border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <nav className="page-container flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-display font-black tracking-tighter text-fg group-hover:text-accent transition-colors">
              mutfak
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-body rounded-lg transition-all duration-150 ${
                  pathname === link.href
                    ? 'text-accent bg-accent/10'
                    : 'text-fg-muted hover:text-fg hover:bg-bg-tertiary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Tema butonu */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-bg-tertiary transition-colors text-fg-muted hover:text-fg"
              aria-label="Tema değiştir"
            >
              {isDark ? '☀️' : '🌙'}
            </button>

            <Link
              href="/contact"
              className="hidden lg:inline-flex btn-primary text-sm px-5 py-2.5"
            >
              İletişime Geç
              <span className="text-base">→</span>
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-bg-tertiary transition-colors"
              aria-label="Menü"
            >
              <span className={`block w-5 h-0.5 bg-fg transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-fg transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-fg transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-bg transition-all duration-500 lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full page-container pt-24 pb-12">
          <nav className="flex flex-col gap-2 flex-1">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-4xl font-display font-bold tracking-tight py-3 transition-all duration-200 border-b border-border ${
                  pathname === link.href ? 'text-accent' : 'text-fg hover:text-accent'
                }`}
                style={{
                  animationDelay: `${i * 0.05}s`,
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? 'translateX(0)' : 'translateX(-20px)',
                  transition: `all 0.3s ease ${i * 0.06}s`,
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="btn-primary self-start text-base px-8 py-4">
            İletişime Geç →
          </Link>
        </div>
      </div>
    </>
  )
}
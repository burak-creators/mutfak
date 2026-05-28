'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import toast from 'react-hot-toast'

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: '📊', exact: true },
  { href: '/admin/blog', label: 'Blog', icon: '✍️' },
  { href: '/admin/portfolio', label: 'Portföy', icon: '🖼️' },
  { href: '/admin/about', label: 'Hakkımızda', icon: '👋' },
  { href: '/admin/messages', label: 'Mesajlar', icon: '💬' },
  { href: '/admin/moodboard', label: 'İlham Panosu', icon: '🎨' },
  { href: '/admin/ai', label: 'Yapay Zeka', icon: '🤖' },
  { href: '/admin/settings', label: 'Ayarlar', icon: '⚙️' },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  const handleLogout = async () => {
    setLoggingOut(true)
    await fetch('/api/auth/logout', { method: 'POST' })
    toast.success('Çıkış yapıldı')
    router.push('/')
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl font-display font-black tracking-tighter text-fg group-hover:text-accent transition-colors">
            mutfak
          </span>
          <span className="text-xs font-mono bg-accent/20 text-accent px-2 py-0.5 rounded-md">admin</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {NAV.map(link => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className={`admin-nav-link ${isActive(link.href, link.exact) ? 'active' : ''}`}
          >
            <span>{link.icon}</span>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border space-y-2">
        <Link
          href="/"
          target="_blank"
          className="admin-nav-link text-xs"
          onClick={() => setMobileOpen(false)}
        >
          <span>🌐</span>
          <span>Siteyi Gör</span>
        </Link>
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="admin-nav-link w-full text-left text-red-400 hover:text-red-300 hover:bg-red-500/10"
        >
          <span>🚪</span>
          <span>{loggingOut ? 'Çıkılıyor...' : 'Çıkış Yap'}</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-64 bg-bg-secondary border-r border-border flex-col z-40">
        <SidebarContent />
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-bg-secondary border-b border-border flex items-center justify-between px-4 h-14">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="text-lg font-display font-black text-fg">mutfak</span>
          <span className="text-xs font-mono bg-accent/20 text-accent px-2 py-0.5 rounded-md">admin</span>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg hover:bg-bg-tertiary"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-bg-secondary pt-14">
          <SidebarContent />
        </div>
      )}

      {/* Mobile spacer */}
      <div className="lg:hidden h-14" />
    </>
  )
}

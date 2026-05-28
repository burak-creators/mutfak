export const dynamic = 'force-dynamic'

import Navbar from '@/components/frontend/Navbar'
import Footer from '@/components/frontend/Footer'
import EasterEggModal from '@/components/frontend/EasterEggModal'
import ChatWidget from '@/components/frontend/ChatWidget'

export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className="grain-overlay" />
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
      <EasterEggModal />
      <ChatWidget />
    </>
  )
}

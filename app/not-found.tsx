import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6">
      <div className="text-center max-w-lg">
        <div className="text-8xl mb-8 animate-bounce">🍳</div>
        <p className="section-label mb-4">404</p>
        <h1 className="text-5xl lg:text-6xl font-display font-black tracking-tighter text-fg mb-6">
          Bu Tarif<br />Bulunamadı
        </h1>
        <p className="text-fg-muted text-lg mb-10 leading-relaxed">
          Aradığın sayfa mutfaktan çıkmış olabilir.
          Menüye dönüp tekrar deneyelim.
        </p>
        <Link href="/" className="btn-primary text-base px-8 py-4">
          Ana Sayfaya Dön →
        </Link>
      </div>
    </div>
  )
}

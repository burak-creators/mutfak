'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { PortfolioItem } from '@prisma/client'

interface Props {
  items: PortfolioItem[]
  categories: string[]
}

export default function PortfolioGrid({ items, categories }: Props) {
  const [active, setActive] = useState('Hepsi')

  const filtered = active === 'Hepsi' ? items : items.filter(i => i.category === active)

  return (
    <>
      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 rounded-full text-sm font-body transition-all duration-200 ${
              active === cat
                ? 'bg-accent text-white'
                : 'bg-bg-tertiary text-fg-muted hover:text-fg border border-border'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-6xl mb-4">🍽️</p>
          <p className="text-fg-muted">Bu kategoride henüz çalışma yok.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <Link
              key={item.id}
              href={`/work/${item.slug}`}
              className="group card hover:border-accent/20 overflow-hidden"
            >
              <div className="relative aspect-video bg-bg-tertiary overflow-hidden">
                {item.coverImage ? (
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-20">🍳</div>
                )}
              </div>
              <div className="p-6">
                <span className="text-xs font-mono text-accent">{item.category}</span>
                <h3 className="font-display font-bold text-lg text-fg mt-1 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                {item.featured && (
                  <span className="inline-flex items-center gap-1 mt-2 text-xs font-mono bg-accent/10 text-accent px-2 py-0.5 rounded-md">
                    ⭐ Öne Çıkan
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}

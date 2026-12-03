'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const images = [
  {
    src: '/marquee/marquee-1.webp',
    alt: 'Blessings Marquee grand wedding hall with red carpet aisle and chandelier draping',
    aspect: 'wide',
  },
  {
    src: '/marquee/marquee-2.webp',
    alt: 'Illuminated marquee reception hall with crystal floral pillars and golden seating',
    aspect: 'wide',
  },
  {
    src: '/marquee/marquee-4.webp',
    alt: 'Mirror walkway and floral canopy setup inside Blessings Marquee',
    aspect: 'wide',
  },
  {
    src: '/marquee/marquee-5.webp',
    alt: 'Grand floral arch entrance along the mirrored aisle at the marquee',
    aspect: 'tall',
  },
  {
    src: '/marquee/marquee-6.webp',
    alt: 'Royal wedding stage adorned with rose floral wall and golden mirror frames',
    aspect: 'wide',
  },
  {
    src: '/marquee/marquee-7.webp',
    alt: 'Gold banquet dining chairs and floral table arrangement at the marquee',
    aspect: 'wide',
  },
]

function GalleryItem({
  src,
  alt,
  index,
  onSelect,
}: {
  src: string
  alt: string
  index: number
  onSelect: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="relative rounded-2xl overflow-hidden group cursor-pointer aspect-[4/3] w-full"
      style={{ border: '1px solid rgba(212,175,55,0.16)' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
      aria-label={`View image: ${alt}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex items-end p-5 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          background: 'linear-gradient(to top, rgba(11,11,11,0.92) 0%, rgba(11,11,11,0.25) 60%, transparent 100%)',
        }}
      >
        <div>
          <p className="font-cormorant text-cream-white/95 italic text-sm leading-relaxed">
            {alt}
          </p>
        </div>
      </motion.div>

      {/* Gold corner accent on hover */}
      <motion.div
        className="absolute top-3 right-3 w-6 h-6 z-10"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M0 0 L12 0 L12 2 L2 2 L2 12 L0 12 Z" fill="#D4AF37" opacity="0.8" />
        </svg>
      </motion.div>

      {/* Glass reflection shimmer */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        initial={{ x: '-100%', opacity: 0 }}
        animate={{ x: hovered ? '100%' : '-100%', opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 50%, transparent)',
        }}
      />
    </motion.div>
  )
}

export default function GallerySection() {
  const [selected, setSelected] = useState<{ src: string; alt: string } | null>(null)

  return (
    <section
      id="gallery"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0D0A06 0%, #0B0B0B 100%)' }}
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="ornament mb-6">The Marquee</div>
          <h2 className="font-playfair text-4xl md:text-5xl text-cream-white mb-4">
            The Wedding Atmosphere Awaits
          </h2>
          <p className="font-cormorant text-xl text-warm-beige/70 italic max-w-xl mx-auto">
            A glimpse of Blessings Marquee &amp; the elegance prepared for our wedding celebration
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <GalleryItem
              key={img.src}
              {...img}
              index={i}
              onSelect={() => setSelected(img)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox preview */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[220] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Marquee photo preview"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close photo preview"
                className="absolute -top-3 -right-3 z-10 w-10 h-10 rounded-full bg-[#141210] border border-gold/50 text-gold flex items-center justify-center hover:bg-gold hover:text-black transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-gold/35 bg-[#0B0B0B]">
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  className="object-contain"
                  sizes="95vw"
                />
              </div>
              <p className="font-cormorant italic text-center text-warm-beige/85 text-lg mt-4">
                {selected.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

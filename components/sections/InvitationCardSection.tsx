'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, X, ZoomIn } from 'lucide-react'

export default function InvitationCardSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  return (
    <section
      id="wedding-card"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0B0B0B 0%, #0E0B07 100%)',
        padding: '100px 24px',
      }}
    >
      {/* Ambient gold glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60vw',
          height: '60vw',
          background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.07) 0%, transparent 65%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 48 }}
        >
          <div className="ornament" style={{ marginBottom: 22 }}>Official Invitation</div>
          <h2 className="font-playfair text-4xl md:text-5xl text-cream-white" style={{ marginBottom: 14 }}>
            Wedding Invitation Card
          </h2>
          <p className="font-cormorant text-xl text-warm-beige/70 italic">
            Tap the card below to view full size
          </p>
        </motion.div>

        {/* Centered Wedding Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <div
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setLightboxOpen(true)
              }
            }}
            aria-label="Enlarge wedding invitation card"
            className="group relative w-full cursor-pointer transition-transform duration-500 hover:-translate-y-1.5"
            style={{
              maxWidth: 430,
              borderRadius: 20,
              padding: 2,
              background:
                'linear-gradient(135deg, rgba(212,175,55,0.75), rgba(212,175,55,0.16) 50%, rgba(212,175,55,0.55))',
              boxShadow: '0 30px 80px rgba(0,0,0,0.7), 0 0 50px rgba(212,175,55,0.14)',
            }}
          >
            <div
              className="relative overflow-hidden bg-[#12100C] aspect-[430/625]"
              style={{ borderRadius: 18 }}
            >
              <Image
                src="/invitation-card.jpg"
                alt="Official Wedding Invitation Card of Salma Ihsan and Muhammad Mustafa"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                sizes="(max-width: 640px) 92vw, 430px"
                priority
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center"
                style={{
                  padding: 20,
                  background: 'linear-gradient(to top, rgba(11,11,11,0.85) 0%, transparent 45%)',
                }}
              >
                <span
                  className="inline-flex items-center gap-2 font-poppins text-[11px] tracking-[0.2em] uppercase text-gold bg-[#0B0B0B]/85 rounded-full border border-gold/40"
                  style={{ padding: '8px 16px' }}
                >
                  <ZoomIn size={14} />
                  Tap to View Full Card
                </span>
              </div>
            </div>
          </div>

          <a
            href="/invitation-card.jpg"
            download="Muhammad-Mustafa-Wedding-Card.jpg"
            className="inline-flex items-center gap-2 font-poppins text-xs tracking-[0.2em] uppercase text-warm-beige/85 hover:text-gold transition-colors rounded-full border border-gold/30 hover:border-gold/60 bg-white/[0.03]"
            style={{ marginTop: 28, padding: '12px 24px', textDecoration: 'none' }}
          >
            <Download size={14} className="text-gold" />
            Save Invitation Card
          </a>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[220] bg-black/90 backdrop-blur-md flex items-center justify-center"
            style={{ padding: 16 }}
            role="dialog"
            aria-modal="true"
            aria-label="Wedding invitation card preview"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full max-h-[90vh] flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close card preview"
                className="absolute -top-3 -right-3 z-10 w-10 h-10 rounded-full bg-[#141210] border border-gold/50 text-gold flex items-center justify-center hover:bg-gold hover:text-black transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
              <div className="relative w-full aspect-[430/625] max-h-[85vh] rounded-xl overflow-hidden border border-gold/40 shadow-2xl">
                <Image
                  src="/invitation-card.jpg"
                  alt="Official Wedding Invitation Card of Salma Ihsan and Muhammad Mustafa"
                  fill
                  className="object-contain bg-[#12100C]"
                  sizes="(max-width: 768px) 95vw, 520px"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

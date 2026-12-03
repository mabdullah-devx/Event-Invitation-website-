'use client'

import { motion } from 'framer-motion'
import { MapPin, Navigation, Car, Calendar, Clock, Users, Phone } from 'lucide-react'
import { WEDDING_DETAILS } from '@/lib/utils'

export default function VenueSection() {
  const details = [
    {
      icon: Calendar,
      label: 'Barat Ceremony',
      value: `${WEDDING_DETAILS.barat.dateLabel} · ${WEDDING_DETAILS.barat.timeLabel}`,
    },
    {
      icon: Clock,
      label: 'Walima Ceremony',
      value: `${WEDDING_DETAILS.walima.dateLabel} · ${WEDDING_DETAILS.walima.timeLabel}`,
    },
    {
      icon: MapPin,
      label: 'Barat Venue',
      value: WEDDING_DETAILS.barat.venue,
    },
    {
      icon: Users,
      label: 'Family & Hosts',
      value: WEDDING_DETAILS.family.join(' · '),
    },
    {
      icon: Phone,
      label: 'Contacts',
      value: WEDDING_DETAILS.contacts.map((c) => `${c.name} (${c.display})`).join(' · '),
    },
  ]

  return (
    <section
      id="venue"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0E0B07 0%, #0D0A06 100%)',
        padding: '110px 24px',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          pointerEvents: 'none',
          top: '5%',
          left: '50%',
          width: 900,
          height: 500,
          transform: 'translateX(-50%)',
          background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 65%)',
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 1152, margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <div className="ornament" style={{ marginBottom: '24px' }}>The Venues</div>
          <h2 className="font-playfair text-cream-white" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.15rem)', marginBottom: '14px' }}>
            Malik Guesthouse Urbashi
          </h2>
          <p className="font-cormorant italic text-warm-beige/75" style={{ fontSize: '20px' }}>
            Gurguri, Tehsil BD Shah, Karak &nbsp;·&nbsp; Barat at Blessings Marquee, Islamabad
          </p>
        </motion.div>

        {/* Content grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '32px',
            alignItems: 'stretch',
          }}
          className="lg:grid-cols-2"
        >
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            style={{ position: 'relative', minHeight: 460 }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                minHeight: 460,
                borderRadius: 20,
                padding: 1,
                background: 'linear-gradient(135deg, rgba(212,175,55,0.55), rgba(212,175,55,0.08) 45%, rgba(212,175,55,0.3))',
                boxShadow: '0 25px 70px rgba(0,0,0,0.55)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  minHeight: 458,
                  overflow: 'hidden',
                  borderRadius: 19,
                  background: '#0B0B0B',
                }}
              >
                <iframe
                  title="Malik Guesthouse Urbashi, Gurguri, Tehsil BD Shah, Karak location"
                  src="https://maps.google.com/maps?q=Gurguri,Banda%20Daud%20Shah,Karak,Pakistan&t=&z=12&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    minHeight: 458,
                    filter: 'grayscale(0.82) brightness(0.68) contrast(1.15)',
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                {/* Soft gold vignette */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    background: 'linear-gradient(160deg, rgba(212,175,55,0.14) 0%, transparent 40%), linear-gradient(0deg, rgba(11,11,11,0.55), transparent 55%)',
                  }}
                />

                {/* Pulsing pin */}
                <div style={{ position: 'absolute', top: '48%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none' }}>
                  <motion.div
                    animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                    style={{ position: 'absolute', width: 40, height: 40, left: -20, top: -20, borderRadius: '999px', background: 'rgba(212,175,55,0.4)' }}
                  />
                  <div
                    style={{
                      position: 'relative',
                      width: 40,
                      height: 40,
                      borderRadius: '999px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#0B0B0B',
                      border: '1.5px solid #D4AF37',
                      boxShadow: '0 0 20px rgba(212,175,55,0.5)',
                    }}
                  >
                    <MapPin size={18} color="#D4AF37" fill="rgba(212,175,55,0.15)" />
                  </div>
                </div>

                {/* Label chip */}
                <div
                  style={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 14px',
                    borderRadius: 8,
                    background: 'rgba(11,11,11,0.84)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(212,175,55,0.3)',
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '999px', background: '#D4AF37' }} />
                  <span className="font-poppins" style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(233,223,199,0.85)' }}>
                    Gurguri, Tehsil BD Shah, Karak
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            {/* Venue card */}
            <div
              style={{
                flex: 1,
                borderRadius: 20,
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                gap: '22px',
                background: '#141210',
                border: '1px solid rgba(212,175,55,0.28)',
                boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.12), 0 20px 50px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    minWidth: 48,
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'radial-gradient(circle, rgba(212,175,55,0.2), rgba(212,175,55,0.05))',
                    border: '1px solid rgba(212,175,55,0.4)',
                    boxShadow: '0 0 16px rgba(212,175,55,0.15)',
                  }}
                >
                  <MapPin size={20} color="#D4AF37" />
                </div>
                <div>
                  <h3 className="font-playfair text-cream-white" style={{ fontSize: 22, marginBottom: 4 }}>
                    Malik Guesthouse Urbashi
                  </h3>
                  <p className="font-cormorant italic text-warm-beige/70" style={{ fontSize: 17 }}>
                    Gurguri, Tehsil BD Shah, Karak
                  </p>
                </div>
              </div>

              <div style={{ height: 1, width: '100%', background: 'linear-gradient(90deg, rgba(212,175,55,0.35), transparent)' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        minWidth: 34,
                        borderRadius: '999px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(212,175,55,0.08)',
                        border: '1px solid rgba(212,175,55,0.25)',
                        marginTop: 2,
                      }}
                    >
                      <Icon size={14} color="#D4AF37" />
                    </div>
                    <div>
                      <p className="font-poppins" style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(233,223,199,0.45)', marginBottom: 2 }}>
                        {label}
                      </p>
                      <p className="font-cormorant text-cream-white leading-snug" style={{ fontSize: 17 }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Guest arrival note */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 16,
                padding: '18px 20px',
                borderRadius: 14,
                background: '#141210',
                border: '1px solid rgba(212,175,55,0.15)',
                borderLeft: '2px solid rgba(212,175,55,0.5)',
              }}
            >
              <Car size={18} color="#D4AF37" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <p className="font-poppins" style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(233,223,199,0.5)', marginBottom: 4 }}>
                  Hospitality &amp; Parking
                </p>
                <p className="font-cormorant italic text-warm-beige/80" style={{ fontSize: 16, lineHeight: 1.5 }}>
                  Guest parking is available at both Malik Guesthouse Urbashi (Karak) and Blessings Marquee (Islamabad). For route guidance, feel free to call Malik Hanif Ullah or Malik Kalim Ullah.
                </p>
              </div>
            </div>

            {/* Directions buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <motion.a
                href={WEDDING_DETAILS.walima.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="font-poppins"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '16px 20px',
                  fontSize: 11,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #D4AF37 0%, #B8912C 100%)',
                  color: '#0B0B0B',
                  borderRadius: 10,
                  boxShadow: '0 8px 30px rgba(212,175,55,0.3)',
                  textDecoration: 'none',
                }}
                aria-label="Get directions to Malik Guesthouse Urbashi, Karak"
              >
                <Navigation size={15} />
                Walima Venue Map
              </motion.a>

              <motion.a
                href={WEDDING_DETAILS.barat.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="font-poppins"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '16px 20px',
                  fontSize: 11,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  background: 'rgba(212,175,55,0.08)',
                  border: '1px solid rgba(212,175,55,0.45)',
                  color: '#F0D060',
                  borderRadius: 10,
                  textDecoration: 'none',
                }}
                aria-label="Get directions to Blessings Marquee, Islamabad"
              >
                <Navigation size={15} />
                Barat Marquee Map
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

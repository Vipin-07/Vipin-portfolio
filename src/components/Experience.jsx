import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, FileText, Award, ExternalLink } from 'lucide-react'
import { experience } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import Kicker from './Kicker.jsx'
import TiltCard from './TiltCard.jsx'

export default function Experience() {
  const [active, setActive] = useState(null)

  return (
    <section id="experience" className="py-24 md:py-32 border-t border-paperline bg-[radial-gradient(ellipse_at_top_left,rgb(var(--c-coral)/0.04),transparent_55%)]">
      <div className="max-w-wrap mx-auto px-6 md:px-8">
        <Kicker>Experience &amp; Certifications</Kicker>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-4 max-w-xl">
          The credentials behind the claims.
        </h2>
        <p className="text-inkdim text-[15px] mb-14 max-w-lg">
          {experience.length} entries, each dated and sourced — open any card to view the original
          certificate or offer letter.
        </p>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {experience.map((e, i) => (
            <TiltCard
              as="button"
              key={e.id}
              strength={8}
              onClick={() => (e.pdf ? window.open(asset(e.pdf), '_blank', 'noopener') : setActive(e))}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="depth-card group text-left glass rounded-2xl overflow-hidden flex flex-col hover:shadow-[0_30px_70px_-24px_rgba(31,138,133,0.28)] transition-shadow"
            >
              <div className="relative aspect-[4/3] bg-paper overflow-hidden border-b border-paperline">
                {e.pdf ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy to-ink text-white/80">
                    <FileText size={30} className="text-amber" />
                    <span className="font-mono text-[10.5px] uppercase tracking-wide">Offer Letter · PDF</span>
                  </div>
                ) : (
                  <img
                    src={asset(e.image)}
                    alt={e.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <span className="absolute top-3 left-3 font-mono text-[10px] bg-navy/90 text-white px-2 py-1 rounded-md backdrop-blur-sm">
                  {e.date}
                </span>
                <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-navy opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={13} />
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <Award size={15} className="text-amber mb-2" />
                <h3 className="font-medium text-ink text-[14.5px] leading-snug mb-1">{e.title}</h3>
                <p className="font-mono text-[11.5px] text-teal">{e.issuer}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl w-full max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-end mb-3">
                <button
                  onClick={() => setActive(null)}
                  className="text-white/80 hover:text-amber flex items-center gap-1.5 font-mono text-sm"
                >
                  close <X size={16} />
                </button>
              </div>
              <img src={asset(active.image)} alt={active.title} className="w-full max-h-[72vh] object-contain rounded-xl border border-white/10" />
              <p className="text-center font-mono text-[13px] text-white/70 mt-4">
                {active.title} — {active.issuer}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

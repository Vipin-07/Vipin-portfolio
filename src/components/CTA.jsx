import { motion } from 'framer-motion'
import { ArrowRight, Download, ExternalLink } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import { useMagnetic } from '../hooks/useMagnetic.js'

export default function CTA() {
  const primaryRef = useMagnetic(0.2)
  const secondaryRef = useMagnetic(0.2)

  return (
    <section className="border-t border-paperline">
      <div className="max-w-wrap mx-auto px-6 md:px-8 py-24 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-navy px-8 py-16 md:px-16 md:py-20 text-center"
        >
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          <div className="relative">
            <div className="inline-flex items-center gap-2 font-mono text-[12px] text-amber border border-amber/30 bg-amber/10 px-3 py-1 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber" />
              {profile.status}
            </div>
            <h2 className="font-display text-3xl md:text-[42px] font-semibold text-white max-w-2xl mx-auto leading-tight">
              Have a data problem worth solving? Let's talk.
            </h2>
            <p className="text-white/60 text-[15.5px] max-w-md mx-auto mt-5">
              Whether it's a Data Analytics, AI/ML, or Software Engineering internship — I reply
              fast, and I'd rather show you the work than just tell you about it.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
              <a
                ref={primaryRef}
                href="#contact"
                className="inline-flex items-center gap-2 bg-amber text-ink font-medium text-sm px-7 py-3.5 rounded-full hover:brightness-95 transition-all"
              >
                Get in touch <ArrowRight size={16} />
              </a>
              <a
                ref={secondaryRef}
                href={asset(profile.resume)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/25 text-white font-medium text-sm px-7 py-3.5 rounded-full hover:border-white/50 transition-colors"
              >
                <Download size={16} /> Download résumé
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-10 pt-8 border-t border-white/10 font-mono text-[12px] text-white/50">
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                {profile.githubHandle}
              </a>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <a href={profile.algoverse} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white transition-colors">
                algoverseweb.vercel.app <ExternalLink size={11} />
              </a>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>{profile.email}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

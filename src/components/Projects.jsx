import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X, FileSearch, Compass, Target, ExternalLink } from 'lucide-react'
import { projects, profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import Kicker from './Kicker.jsx'
import TiltCard from './TiltCard.jsx'
import CampusERP from './CampusERP.jsx'

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section id="projects" className="py-24 md:py-32 border-t border-paperline">
      <div className="max-w-wrap mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Kicker>Projects</Kicker>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-4 max-w-xl">
            Selected work, built to solve real problems.
          </h2>
          <p className="text-inkdim text-[15px] mb-14 max-w-lg">
            An academic ERP case study and four public projects across learning tools, AI interfaces, data analysis and computer vision. Explore the
            problem → approach → result breakdown.
          </p>
        </motion.div>

        <CampusERP />
        <div className="project-grid grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <TiltCard
              as="article"
              key={p.id}
              strength={11}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.08 }}
              className="depth-card group glass rounded-2xl overflow-hidden flex flex-col hover:shadow-[0_30px_70px_-24px_rgb(var(--c-teal)/0.3)] transition-shadow"
            >
              <div className="relative aspect-[16/9] bg-paper overflow-hidden">
                <img
                  src={asset(p.image)}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 font-mono text-[10.5px] bg-navy text-white px-2.5 py-1 rounded-md uppercase tracking-wide">
                  {p.flag}
                </span>
              </div>
              <div className="p-7 md:p-8 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">{p.title}</h3>
                    <p className="font-mono text-[12px] text-inkdim mt-1">{p.subtitle}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-lg font-semibold text-amber">{p.metric.value}</div>
                    <div className="font-mono text-[10px] text-inkdim uppercase">{p.metric.label}</div>
                  </div>
                </div>

                {p.tagline && (
                  <p className="text-ink text-[14.5px] font-medium mt-3 italic">{p.tagline}</p>
                )}

                <p className="text-inkdim text-[14.5px] mt-4 leading-relaxed">{p.description}</p>

                <ul className="mt-4 space-y-1.5">
                  {p.highlights.map((h) => (
                    <li key={h} className="text-[13.5px] text-inkdim pl-4 relative">
                      <span className="absolute left-0 text-teal">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-6 mb-6 mt-auto">
                  {p.tags.map((t) => (
                    <span key={t} className="font-mono text-[11px] text-inkdim border border-paperline px-2.5 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    onClick={() => setActive(p)}
                    className="inline-flex items-center gap-1.5 font-mono text-[13px] text-navy hover:text-amber transition-colors"
                  >
                    Case study <FileSearch size={14} />
                  </button>
                  <div className="flex flex-wrap items-center gap-4">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[13px] text-teal hover:text-amber transition-colors"
                      >
                        Live demo <ExternalLink size={14} />
                      </a>
                    )}
                    <a
                      href={p.repoUrl || profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[13px] text-inkdim hover:text-teal transition-colors"
                    >
                      View repo <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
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
            className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              className="glass rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-8 md:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">{active.title}</h3>
                  <p className="font-mono text-[12px] text-inkdim mt-1">{active.subtitle}</p>
                </div>
                <button onClick={() => setActive(null)} aria-label="Close case study" className="text-inkdim hover:text-ink">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex gap-3">
                  <FileSearch size={18} className="text-coral shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wide text-coral mb-1">Problem</div>
                    <p className="text-inkdim text-[14.5px] leading-relaxed">{active.problem}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Compass size={18} className="text-teal shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wide text-teal mb-1">Approach</div>
                    <p className="text-inkdim text-[14.5px] leading-relaxed">{active.approach}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Target size={18} className="text-amber shrink-0 mt-0.5" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wide text-amber mb-1">Result</div>
                    <p className="text-inkdim text-[14.5px] leading-relaxed">{active.result}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 mt-8">
                {active.liveUrl && (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[13px] text-teal hover:text-amber transition-colors"
                  >
                    Live demo <ExternalLink size={14} />
                  </a>
                )}
                <a
                  href={active.repoUrl || profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[13px] text-navy hover:text-amber transition-colors"
                >
                  View repo <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

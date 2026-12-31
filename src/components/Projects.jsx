import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X, FileSearch, Compass, Target, ExternalLink } from 'lucide-react'
import { projects, profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import Kicker from './Kicker.jsx'
import ProjectGallery from './ProjectGallery.jsx'
import CampusERP from './CampusERP.jsx'

export default function Projects() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const close = e => { if (e.key === 'Escape') setActive(null) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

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
        <ProjectGallery onCaseStudy={setActive} />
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
              role="dialog" aria-modal="true" aria-label={active.title + " case study"}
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

              <img src={asset(active.image)} alt={active.title + " illustrative interface"} className="w-full rounded-xl mb-6" />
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

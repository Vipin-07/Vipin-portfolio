import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, ExternalLink, Database } from 'lucide-react'
import { SiPython, SiTensorflow } from 'react-icons/si'
import DataSignature from './DataSignature.jsx'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import { useMagnetic } from '../hooks/useMagnetic.js'

export default function Hero() {
  const primaryRef = useMagnetic(0.2)
  const secondaryRef = useMagnetic(0.2)
  const { scrollY } = useScroll()
  const parallaxY = useTransform(scrollY, [0, 600], [0, -40])
  const parallaxRotate = useTransform(scrollY, [0, 600], [0, 3])

  return (
    <section id="home" className="pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="max-w-wrap mx-auto px-6 md:px-8 grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 font-mono text-[12.5px] text-teal border border-teal/30 bg-teal/5 px-3 py-1 rounded-full mb-7"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal" />
            {profile.status}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[42px] leading-[1.08] md:text-[58px] font-semibold text-ink tracking-tight"
          >
            {profile.tagline.split(' ').slice(0, 2).join(' ')}{' '}
            <span className="text-navy/60">{profile.tagline.split(' ').slice(2).join(' ')}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-inkdim text-[16.5px] max-w-lg"
          >
            I'm {profile.name} — a {profile.degree.split(',')[0]} student and aspiring Data
            Analytics &amp; AI Engineer, passionate about turning raw datasets into actionable
            insights through analytics, machine learning, and intelligent automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              ref={primaryRef}
              href="#projects"
              className="inline-flex items-center gap-2 bg-navy text-white font-medium text-sm px-6 py-3.5 rounded-full hover:bg-ink transition-colors"
            >
              See the work <ArrowRight size={16} />
            </a>
            <a
              ref={secondaryRef}
              href={asset(profile.resume)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-navy/20 text-navy font-medium text-sm px-6 py-3.5 rounded-full hover:border-amber hover:text-amber transition-colors"
            >
              <Download size={16} /> Download résumé
            </a>
            <a
              href={profile.algoverse}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-teal/30 text-teal font-medium text-sm px-6 py-3.5 rounded-full hover:border-amber hover:text-amber transition-colors"
            >
              AlgoVerse (live) <ExternalLink size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-7 flex items-center gap-5"
          >
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-inkdim hover:text-navy transition-colors">
              <Github size={19} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-inkdim hover:text-navy transition-colors">
              <Linkedin size={19} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="text-inkdim hover:text-navy transition-colors">
              <Mail size={19} />
            </a>
            <span className="font-mono text-[12px] text-inkdim">{profile.githubHandle}</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          style={{ y: parallaxY, rotate: parallaxRotate }}
          className="relative flex justify-center"
        >
          <div className="glass rounded-3xl p-6">
            <DataSignature />
          </div>

          {/* Floating badges — real technologies, not decoration */}
          <motion.div
            className="hidden sm:flex absolute -top-5 -left-5 items-center gap-1.5 glass rounded-full px-3.5 py-2 font-mono text-[11.5px] text-navy shadow-lg"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SiPython size={13} /> Python
          </motion.div>
          <motion.div
            className="hidden sm:flex absolute top-1/3 -right-7 items-center gap-1.5 glass rounded-full px-3.5 py-2 font-mono text-[11.5px] text-navy shadow-lg"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <SiTensorflow size={13} /> TensorFlow
          </motion.div>
          <motion.div
            className="hidden sm:flex absolute -bottom-5 left-1/4 items-center gap-1.5 glass rounded-full px-3.5 py-2 font-mono text-[11.5px] text-navy shadow-lg"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <Database size={13} /> SQL
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="max-w-wrap mx-auto px-6 md:px-8 mt-16 pt-8 border-t border-paperline"
      >
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4 font-mono text-[12.5px] text-inkdim">
          <span className="text-ink font-medium">1,000 synthetic sales records analyzed</span>
          <span className="w-1 h-1 rounded-full bg-paperline hidden sm:block" />
          <span>8 credentials and programmes</span>
          <span className="w-1 h-1 rounded-full bg-paperline hidden sm:block" />
          <span>4 public projects showcased</span>
          <span className="w-1 h-1 rounded-full bg-paperline hidden sm:block" />
          <span className="text-teal">AlgoVerse — live on Vercel</span>
        </div>
      </motion.div>
    </section>
  )
}

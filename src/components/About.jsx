import { motion, useInView, useMotionValue, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Github, Linkedin, Mail, Download, GraduationCap, Laptop, Rocket, Award, Target } from 'lucide-react'
import { profile, summary, stats, currentlyList } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import Kicker from './Kicker.jsx'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)
  const mv = useMotionValue(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(mv, value, {
      duration: 1.1,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value, mv])

  return (
    <span ref={ref} className="font-tabular">
      {display}
      {suffix}
    </span>
  )
}

const ICONS = { grad: GraduationCap, laptop: Laptop, rocket: Rocket, award: Award, target: Target }

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-paperline bg-[radial-gradient(ellipse_at_top_left,rgb(var(--c-teal)/0.045),transparent_55%)]">
      <div className="max-w-wrap mx-auto px-6 md:px-8">
        <Kicker>About</Kicker>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl md:text-4xl font-semibold text-ink mb-14 max-w-xl"
        >
          Evidence over assumptions.
        </motion.h2>

        <div className="grid md:grid-cols-[1.3fr_0.9fr] gap-6 items-start">
          {/* LEFT — full bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8 md:p-10"
          >
            <p className="text-inkdim text-[15.5px] leading-relaxed mb-5">{summary}</p>

            <p className="text-inkdim text-[15.5px] leading-relaxed mb-5">
              Outside of coursework, I designed and built <strong className="text-ink">AlgoVerse</strong>
              {' '}end to end — landing page, course catalog, a step-execution algorithm visualizer, a
              pricing flow, and an in-product AI assistant ("Vera") — and deployed it live rather than
              leaving it as a local exercise.{' '}
              <a href={profile.algoverse} target="_blank" rel="noreferrer" className="text-teal hover:text-amber underline underline-offset-2">
                See it running →
              </a>
            </p>

            <p className="text-inkdim text-[15.5px] leading-relaxed mb-5">
              I recently completed a <strong className="text-ink">Web Development internship at Codomax
              Digital Solutions</strong> (remote, 19 Jul – 3 Aug 2026), working through structured
              front-end and back-end task sheets — my first exposure to shipping inside an external
              team's workflow rather than a solo project.
            </p>

            <p className="text-inkdim text-[15.5px] leading-relaxed">
              I'm most interested in <strong className="text-ink">data analytics roles</strong> —
              applying statistical validation and clean data pipelines toward evidence-based
              decision-making, ideally in public-sector or policy-adjacent data work. Alongside that,
              I keep adding industry certifications (IBM, TCS, Infosys, NASSCOM, GUVI, SimpliLearn) and
              contributing to AlgoVerse.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-8 border-t border-paperline">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-semibold text-navy">
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="font-mono text-[11px] text-inkdim uppercase tracking-wide mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-paperline">
              <div className="font-mono text-[11px] uppercase tracking-wide text-teal mb-5">Right now</div>
              <ul className="grid sm:grid-cols-2 gap-4">
                {currentlyList.map((item) => {
                  const Icon = ICONS[item.icon]
                  return (
                    <li key={item.text} className="flex items-start gap-3">
                      <Icon size={16} className="text-amber shrink-0 mt-0.5" />
                      <span className="text-inkdim text-[14px] leading-snug">{item.text}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </motion.div>

          {/* RIGHT — profile photo, facts, socials */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-2xl overflow-hidden md:sticky md:top-28"
          >
            <div className="relative aspect-[4/3]">
              <img src={asset(profile.avatar)} alt={profile.name} className="w-full h-full object-cover" />
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 bg-teal/90 text-white font-mono text-[11px] px-3 py-1.5 rounded-full backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Open to internships
              </div>
            </div>

            <div className="p-7 bg-navy text-white font-mono text-[13.5px]">
              <div className="text-amber uppercase tracking-wide text-[11px] mb-5">Quick facts</div>
              <dl className="space-y-4 mb-6">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
                  <dt className="text-white/50">education</dt>
                  <dd className="text-right">{profile.degree.split(',')[1]?.trim() || profile.degree}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
                  <dt className="text-white/50">university</dt>
                  <dd className="text-right">{profile.university}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
                  <dt className="text-white/50">graduating</dt>
                  <dd className="text-right">{profile.eduYears}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/50">status</dt>
                  <dd className="text-right text-teal">available</dd>
                </div>
              </dl>

              <div className="grid grid-cols-3 gap-2 mb-5">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"
                   className="flex items-center justify-center gap-1.5 border border-white/15 rounded-lg py-2.5 hover:border-amber hover:text-amber transition-colors">
                  <Github size={16} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                   className="flex items-center justify-center gap-1.5 border border-white/15 rounded-lg py-2.5 hover:border-amber hover:text-amber transition-colors">
                  <Linkedin size={16} />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email"
                   className="flex items-center justify-center gap-1.5 border border-white/15 rounded-lg py-2.5 hover:border-amber hover:text-amber transition-colors">
                  <Mail size={16} />
                </a>
              </div>

              <a
                href={asset(profile.resume)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-amber text-navy font-semibold rounded-lg py-3 hover:bg-white transition-colors"
              >
                <Download size={15} /> Download résumé
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

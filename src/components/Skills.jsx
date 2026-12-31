import { motion } from 'framer-motion'
import {
  SiPython, SiPandas, SiNumpy, SiTensorflow, SiKeras, SiScikitlearn,
  SiReact, SiSpringboot, SiGit, SiGithub, SiHtml5, SiCss, SiJavascript, SiNodedotjs, SiVercel,
} from 'react-icons/si'
import {
  Database, Sigma, ShieldCheck, SearchCheck, Brain, Sparkles, Gauge,
  BarChart3, FileText, LayoutDashboard, Binary, Box, Cpu, Network,
  Code2, Smartphone, CreditCard,
} from 'lucide-react'
import { skillGroups } from '../data/portfolioData.js'
import Kicker from './Kicker.jsx'
import TiltCard from './TiltCard.jsx'

// Real brand logos where one exists; a clean generic icon for conceptual
// skills that don't have (or don't need) a vendor mark.
const ICONS = {
  python: SiPython, pandas: SiPandas, numpy: SiNumpy, sql: Database,
  stats: Sigma, clean: ShieldCheck, eda: SearchCheck,
  tensorflow: SiTensorflow, keras: SiKeras, sklearn: SiScikitlearn,
  deep: Brain, genai: Sparkles, eval: Gauge,
  chart: BarChart3, report: FileText, dashboard: LayoutDashboard,
  dsa: Binary, oop: Box, dbms: Database, os: Cpu, network: Network,
  git: SiGit, github: SiGithub, vscode: Code2,
  html: SiHtml5, css: SiCss, javascript: SiJavascript, nodejs: SiNodedotjs,
  react: SiReact, server: SiSpringboot, box: Box, ui: Smartphone, pricing: CreditCard, vercel: SiVercel,
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 border-t border-paperline bg-[radial-gradient(ellipse_at_top_right,rgb(var(--c-amber)/0.05),transparent_55%)]">
      <div className="max-w-wrap mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Kicker>Skills</Kicker>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-4 max-w-xl">
            The toolkit behind the pipeline.
          </h2>
          <p className="text-inkdim text-[15px] mb-14 max-w-lg">
            A toolkit shaped by coursework, internships and practical projects, linked
            below.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <TiltCard
              strength={7}
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="depth-card glass rounded-2xl p-7 hover:shadow-[0_30px_70px_-24px_rgba(232,163,61,0.2)] transition-shadow"
            >
              <h3 className="font-mono text-[12.5px] uppercase tracking-wide text-navy mb-2">
                {group.title}
              </h3>
              <p className="text-inkdim text-[13px] leading-relaxed mb-5">{group.blurb}</p>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => {
                  const Icon = ICONS[item.icon]
                  return (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-inkdim border border-paperline px-3 py-1.5 rounded-full hover:border-amber hover:text-amber transition-colors"
                    >
                      {Icon && <Icon size={13} />}
                      {item.name}
                    </span>
                  )
                })}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

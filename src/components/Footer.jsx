import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'

const SECTIONS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-paperline">
      <div className="max-w-wrap mx-auto px-6 md:px-8 py-16 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="font-display text-lg font-semibold text-ink mb-3">
            {profile.name}<span className="text-amber">.</span>
          </div>
          <p className="text-inkdim text-[14px] max-w-xs leading-relaxed">
            {profile.role} — {profile.tagline} Open to Data Analytics, AI/ML, and Software
            Engineering internships.
          </p>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-wide text-inkdim mb-4">Sections</div>
          <ul className="space-y-2.5">
            {SECTIONS.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="text-ink/80 text-[14px] hover:text-teal transition-colors">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-wide text-inkdim mb-4">Elsewhere</div>
          <ul className="space-y-2.5">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-ink/80 text-[14px] hover:text-teal transition-colors">
                <Github size={14} /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-ink/80 text-[14px] hover:text-teal transition-colors">
                <Linkedin size={14} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.algoverse} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-ink/80 text-[14px] hover:text-teal transition-colors">
                <ExternalLink size={14} /> AlgoVerse (live)
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-ink/80 text-[14px] hover:text-teal transition-colors">
                <Mail size={14} /> Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paperline">
        <div className="max-w-wrap mx-auto px-6 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[12px] text-inkdim">
            © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind &amp; Framer Motion.
          </p>
          <a href={asset(profile.resume)} target="_blank" rel="noreferrer" className="font-mono text-[12px] text-teal hover:text-amber transition-colors">
            résumé.pdf ↗
          </a>
        </div>
      </div>
    </footer>
  )
}

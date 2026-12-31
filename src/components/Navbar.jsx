import { useEffect, useState } from 'react'
import { Menu, X, Github, Linkedin, ExternalLink } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import ThemeToggle from './ThemeToggle.jsx'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive('#' + e.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all ${
        scrolled ? 'bg-white/55 backdrop-blur-xl border-b border-white/40 shadow-[0_8px_30px_-20px_rgba(16,24,32,0.2)]' : 'bg-transparent'
      }`}
    >
      {/* thin status strip — extra info density, doubles as a live-link teaser */}
      <div className="hidden md:flex items-center justify-center gap-2 bg-navy text-white/80 text-[11px] font-mono py-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
        Open to Data Analytics & AI/ML internships ·
        <a href={profile.algoverse} target="_blank" rel="noreferrer" className="text-amber hover:text-white transition-colors inline-flex items-center gap-1">
          AlgoVerse is live <ExternalLink size={11} />
        </a>
      </div>

      <nav className="max-w-wrap mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-navy">
          <img src={asset(profile.avatar)} alt="" className="w-8 h-8 rounded-full object-cover border border-navy/15" />
          Vipin<span className="text-amber">.</span>
        </a>
        <div className="hidden md:flex items-center gap-8 font-mono text-[13px] text-inkdim">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative py-1 transition-colors hover:text-ink ${
                active === l.href ? 'text-ink' : ''
              }`}
            >
              {l.label}
              {active === l.href && (
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-amber rounded-full" />
              )}
            </a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-inkdim hover:text-navy transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-inkdim hover:text-navy transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <div className="w-px h-5 bg-paperline mx-1" />
          <ThemeToggle />
          <a
            href={asset(profile.resume)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-mono border border-navy/20 px-4 py-2 rounded-full text-navy hover:border-amber hover:text-amber transition-colors"
          >
            résumé.pdf
          </a>
        </div>
        <button
          className="md:hidden text-navy"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-paper border-t border-paperline px-6 py-4 flex flex-col gap-1 font-mono text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 border-b border-paperline text-inkdim">
              {l.label}
            </a>
          ))}
          <a href={asset(profile.resume)} target="_blank" rel="noreferrer" className="py-3 text-navy border-b border-paperline">
            résumé.pdf
          </a>
          <a href={profile.algoverse} target="_blank" rel="noreferrer" className="py-3 text-teal border-b border-paperline flex items-center gap-1.5">
            AlgoVerse (live) <ExternalLink size={13} />
          </a>
          <div className="pt-3 flex items-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-inkdim"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-inkdim"><Linkedin size={18} /></a>
            <ThemeToggle />
            <span className="text-[13px] text-inkdim">Toggle theme</span>
          </div>
        </div>
      )}
    </header>
  )
}

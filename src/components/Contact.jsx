import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Download, ExternalLink, Clock, MapPin } from 'lucide-react'
import { profile } from '../data/portfolioData.js'
import { asset } from '../lib/asset.js'
import Kicker from './Kicker.jsx'

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 border-t border-paperline">
      <div className="max-w-wrap mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Kicker>Contact</Kicker>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-5">
            Let’s build something useful.
          </h2>
          <p className="text-inkdim text-[15.5px] max-w-md mb-8">
            Open to Data Analytics, AI/ML, and Software Engineering internships. Reach out to discuss a project, internship or technical collaboration.
          </p>

          <div className="flex flex-wrap gap-2.5 mb-10">
            {['Data Analytics', 'AI / ML', 'Software Engineering'].map((tag) => (
              <span
                key={tag}
                className="font-mono text-[12px] text-teal border border-teal/30 bg-teal/5 px-3 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="glass rounded-2xl p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Clock size={17} className="text-amber shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wide text-inkdim">Response time</div>
                <div className="text-ink text-[14px] mt-0.5">Usually within a day — email is fastest.</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={17} className="text-amber shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wide text-inkdim">Based in</div>
                <div className="text-ink text-[14px] mt-0.5">India — open to remote work worldwide.</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-3"
        >
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 glass rounded-xl px-5 py-4 font-mono text-[14px] text-inkdim hover:text-ink hover:shadow-[0_20px_50px_-20px_rgba(31,138,133,0.3)] transition-all"
          >
            <Mail size={17} /> {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 glass rounded-xl px-5 py-4 font-mono text-[14px] text-inkdim hover:text-ink hover:shadow-[0_20px_50px_-20px_rgba(31,138,133,0.3)] transition-all"
          >
            <Github size={17} /> {profile.githubHandle}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 glass rounded-xl px-5 py-4 font-mono text-[14px] text-inkdim hover:text-ink hover:shadow-[0_20px_50px_-20px_rgba(31,138,133,0.3)] transition-all"
          >
            <Linkedin size={17} /> {profile.linkedinHandle}
          </a>
          <a
            href={profile.algoverse}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 glass rounded-xl px-5 py-4 font-mono text-[14px] text-teal hover:text-amber hover:shadow-[0_20px_50px_-20px_rgba(232,163,61,0.3)] transition-all"
          >
            <ExternalLink size={17} /> algoverseweb.vercel.app
          </a>
          <a
            href={asset(profile.resume)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 bg-navy text-white rounded-xl px-5 py-4 font-mono text-[14px] hover:bg-ink transition-colors"
          >
            <Download size={17} /> Download résumé
          </a>
        </motion.div>
      </div>
    </section>
  )
}

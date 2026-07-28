import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, X, Send } from 'lucide-react'
import { faq } from '../data/portfolioData.js'

const SUGGESTIONS = ['Skills?', 'Tell me about the CNN project', 'Certifications?', 'How to contact?']

function answer(question) {
  const q = question.toLowerCase()
  const hit = faq.find((item) => item.k.some((k) => q.includes(k)))
  return (
    hit?.a ||
    "I don't have a scripted answer for that yet — try asking about skills, the CNN project, certifications, or how to get in touch."
  )
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const bodyRef = useRef(null)

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          who: 'bot',
          text: "Hi — I'm a quick FAQ assistant for Vipin's portfolio. Ask about skills, projects, certifications, or how to reach him.",
        },
      ])
    }
  }, [open, messages.length])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  function ask(question) {
    const text = question.trim()
    if (!text) return
    setMessages((m) => [...m, { who: 'user', text }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { who: 'bot', text: answer(text) }])
    }, 500)
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Ask about Vipin"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-navy text-white shadow-[0_12px_30px_-8px_rgba(18,32,61,0.5)] flex items-center justify-center hover:scale-105 transition-transform"
      >
        <Bot size={24} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-40 w-[340px] max-w-[calc(100vw-2.5rem)] h-[440px] max-h-[calc(100vh-9rem)] glass rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-paperline bg-paper">
              <span className="w-2 h-2 rounded-full bg-teal" />
              <div className="flex-1">
                <div className="font-mono text-[13px] font-medium text-ink">Ask about Vipin</div>
                <div className="font-mono text-[10.5px] text-inkdim">Instant answers · no API key needed</div>
              </div>
              <button onClick={() => setOpen(false)} className="text-inkdim hover:text-ink">
                <X size={16} />
              </button>
            </div>

            <div ref={bodyRef} className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] text-[13.5px] leading-relaxed px-3.5 py-2.5 rounded-xl ${
                    m.who === 'bot'
                      ? 'bg-paper border border-paperline self-start rounded-bl-sm text-ink'
                      : 'bg-amber/15 border border-amber/30 self-end rounded-br-sm text-ink'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {typing && (
                <div className="self-start bg-paper border border-paperline rounded-xl rounded-bl-sm px-3.5 py-3 flex gap-1">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 rounded-full bg-inkdim/50 animate-bounce"
                      style={{ animationDelay: `${d * 0.15}s` }}
                    />
                  ))}
                </div>
              )}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 mt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => ask(s)}
                      className="font-mono text-[11px] border border-paperline text-inkdim px-2.5 py-1.5 rounded-full hover:border-amber hover:text-amber transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-paperline p-3 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && ask(input)}
                placeholder="e.g. What's the CNN accuracy?"
                className="flex-1 bg-paper border border-paperline rounded-lg px-3 py-2 text-[13px] outline-none focus:border-teal"
              />
              <button
                onClick={() => ask(input)}
                className="bg-navy text-white rounded-lg px-3.5 hover:bg-ink transition-colors"
                aria-label="Send"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

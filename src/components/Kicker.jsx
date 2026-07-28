// Small reusable "eyebrow" label used above every section heading.
// Deliberately not using the "// comment" terminal-style prefix — a plain
// colored dot + tracked-out label reads cleaner in front of a recruiter.
export default function Kicker({ children }) {
  return (
    <div className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold text-teal mb-4 uppercase tracking-[0.12em]">
      <span className="w-1.5 h-1.5 rounded-full bg-teal" />
      {children}
    </div>
  )
}

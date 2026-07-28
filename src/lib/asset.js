// Resolves a filename living in /public against Vite's configured base URL.
// Without this, hardcoded paths like "/profile.png" break the moment
// vite.config.js's `base` isn't "/" (e.g. GitHub Pages project sites serve
// from "/your-repo-name/", not the domain root) — the browser looks for the
// image at the wrong place entirely, which is why it silently 404s.
export function asset(path) {
  const clean = path.replace(/^\//, '')
  const base = import.meta.env.BASE_URL // e.g. "/" in dev, "/VipinBhardwaj-portfolio/" in prod
  return `${base}${clean}`
}

import { useState } from "react"
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { profileMeta } from "../data/content"

export function TopNav({ lang, toggleLang, activeSection, t }) {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32 })
  const cvUrl = profileMeta.cvPath[lang]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#050507]/80 backdrop-blur-xl">
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[1.5px] origin-left bg-gradient-to-r from-zinc-500 via-white to-[#c8e76a]"
      />

      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 font-display text-sm font-bold tracking-wider"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-xs font-extrabold">
            S<span className="text-[#c8e76a]">G</span>
          </span>
          <span className="hidden sm:inline">Sebastián Gómez</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {t.nav.links.map((link) => {
            const active = activeSection === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white/[0.09]"
                  />
                )}
                {link.label}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
            className="h-8 rounded-full border border-white/12 bg-white/[0.03] px-3 font-mono text-[11px] font-bold text-zinc-200 transition hover:border-white/30"
          >
            {lang === "es" ? "EN" : "ES"}
          </button>

          <a
            href={cvUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="PDF ↗"
            className="liquid-btn hidden h-8 items-center gap-1 rounded-full border border-white bg-white px-4 font-mono text-[11px] font-bold text-[#050507] sm:inline-flex"
          >
            <span>{t.nav.cv}</span>
            <ArrowUpRight size={13} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-zinc-200 md:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-white/10 bg-[#050507]/95 md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {t.nav.links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-semibold text-zinc-200 hover:bg-white/[0.05]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={cvUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 font-mono text-xs font-bold text-[#050507]"
              >
                <span>{t.nav.cv}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

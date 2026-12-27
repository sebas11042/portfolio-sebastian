import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Download, Mail, Terminal } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./BrandIcons"
import { HeroCanvas } from "./HeroCanvas"
import { InteractiveProfileCard } from "./InteractiveProfileCard"
import { profileMeta } from "../data/content"

function useTypewriter(phrases) {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [deleting, setDeleting] = useState(false)

  const current = phrases[phraseIdx % phrases.length] || ""

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    let timeout
    if (!deleting && charCount < current.length) {
      timeout = window.setTimeout(() => setCharCount((c) => c + 1), 46)
    } else if (!deleting && charCount >= current.length) {
      timeout = window.setTimeout(() => setDeleting(true), 2100)
    } else if (deleting && charCount > 0) {
      timeout = window.setTimeout(() => setCharCount((c) => c - 1), 24)
    } else {
      timeout = window.setTimeout(() => {
        setDeleting(false)
        setPhraseIdx((i) => (i + 1) % phrases.length)
      }, 120)
    }
    return () => window.clearTimeout(timeout)
  }, [charCount, deleting, current, phrases.length])

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  return reduced ? phrases[0] : current.slice(0, charCount)
}

export function Hero({ isDark, lang, t }) {
  const typedRole = useTypewriter(t.hero.roles)
  const cvUrl = profileMeta.cvPath[lang]

  return (
    <section
      id="inicio"
      className={`relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pb-12 pt-24 sm:px-6 lg:pt-28 ${
        isDark
          ? "atmosphere-dark architect-grid-dark"
          : "atmosphere-light architect-grid-light"
      }`}
    >
      <HeroCanvas isDark={isDark} />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:gap-10">
          {/* Left editorial column */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {/* Availability badge */}
            <div
              className={`mb-6 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-semibold backdrop-blur-md ${
                isDark
                  ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
                  : "border-emerald-700/20 bg-emerald-50 text-emerald-800"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t.hero.badge}
            </div>

            {/* Greeting */}
            <p
              className={`mb-3 font-mono text-sm font-medium ${
                isDark ? "text-cyan-300" : "text-cyan-700"
              }`}
            >
              {t.hero.greeting}
            </p>

            {/* Headline */}
            <h1 className="mb-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.65rem]">
              {t.hero.headlinePrefix}{" "}
              <span
                className={`bg-clip-text text-transparent ${
                  isDark
                    ? "bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400"
                    : "bg-gradient-to-r from-cyan-700 via-blue-700 to-indigo-600"
                }`}
              >
                {t.hero.headlineAccent}
              </span>
            </h1>

            {/* Dynamic terminal role line */}
            <div
              className={`mb-6 inline-flex max-w-full items-center gap-2.5 rounded-xl border px-3.5 py-2 font-mono text-xs sm:text-sm ${
                isDark
                  ? "border-white/10 bg-[#0b0f18]/85 text-slate-200"
                  : "border-slate-200 bg-white/90 text-slate-800 shadow-sm"
              }`}
            >
              <Terminal
                size={15}
                className={isDark ? "shrink-0 text-cyan-400" : "shrink-0 text-cyan-700"}
              />
              <span className="truncate">
                {typedRole}
                <span
                  aria-hidden="true"
                  className={`animate-cursor-blink ml-0.5 inline-block h-4 w-1.5 align-middle ${
                    isDark ? "bg-cyan-400" : "bg-cyan-700"
                  }`}
                />
              </span>
            </div>

            {/* Description */}
            <p
              className={`mb-8 max-w-2xl text-base leading-relaxed sm:text-lg ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {t.hero.description}
            </p>

            {/* Primary CTAs */}
            <div className="mb-8 flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#opensource"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold shadow-lg transition ${
                  isDark
                    ? "bg-cyan-400 text-slate-950 shadow-cyan-500/20 hover:bg-cyan-300"
                    : "bg-slate-950 text-white shadow-slate-900/20 hover:bg-slate-800"
                }`}
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight size={16} />
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={cvUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold transition ${
                  isDark
                    ? "border-white/15 bg-white/[0.04] text-white hover:border-cyan-400/60 hover:text-cyan-300"
                    : "border-slate-300 bg-white text-slate-900 hover:border-cyan-700 hover:text-cyan-800"
                }`}
              >
                <Download size={16} />
                <span>{t.hero.secondaryCta}</span>
              </motion.a>

              <a
                href="#contacto"
                className={`px-3 py-2 text-sm font-semibold underline-offset-4 transition hover:underline ${
                  isDark
                    ? "text-slate-300 hover:text-cyan-300"
                    : "text-slate-700 hover:text-cyan-800"
                }`}
              >
                {t.hero.contactCta} →
              </a>
            </div>

            {/* Social quick row */}
            <div className="flex items-center gap-3">
              {[
                {
                  href: profileMeta.github,
                  label: "GitHub",
                  icon: GithubIcon,
                  external: true,
                },
                {
                  href: profileMeta.linkedin,
                  label: "LinkedIn",
                  icon: LinkedinIcon,
                  external: true,
                },
                {
                  href: `mailto:${profileMeta.email}`,
                  label: "Email",
                  icon: Mail,
                  external: false,
                },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition hover:-translate-y-0.5 ${
                      isDark
                        ? "border-white/10 bg-white/[0.04] text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300"
                        : "border-slate-200 bg-white text-slate-700 hover:border-cyan-700 hover:text-cyan-800"
                    }`}
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
              <span
                className={`ml-2 hidden font-mono text-xs sm:inline ${
                  isDark ? "text-slate-500" : "text-slate-500"
                }`}
              >
                github.com/{profileMeta.githubHandle}
              </span>
            </div>
          </motion.div>

          {/* Right 3D interactive identity card */}
          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
          >
            <InteractiveProfileCard isDark={isDark} t={t} />
          </motion.div>
        </div>

        {/* Bottom verified metrics telemetry bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className={`mt-10 grid grid-cols-2 gap-3 rounded-3xl border p-4 backdrop-blur-xl sm:grid-cols-4 sm:gap-4 sm:p-5 ${
            isDark
              ? "border-white/10 bg-[#0b0f18]/75"
              : "border-slate-200/90 bg-white/85 shadow-sm"
          }`}
        >
          {t.hero.metrics.map((metric) => (
            <div
              key={metric.label}
              className={`rounded-2xl px-3 py-2 text-center sm:text-left ${
                isDark ? "bg-white/[0.02]" : "bg-slate-50/80"
              }`}
            >
              <p
                className={`font-display text-2xl font-bold tracking-tight sm:text-3xl ${
                  isDark ? "text-cyan-300" : "text-cyan-800"
                }`}
              >
                {metric.value}
              </p>
              <p
                className={`mt-0.5 text-xs font-medium ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

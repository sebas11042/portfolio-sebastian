import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Check, Info, X } from "lucide-react"
import { GithubIcon } from "./BrandIcons"
import { MaskReveal, SpotlightCard } from "./MotionPrimitives"

export function ProjectGallery({ t }) {
  const [selected, setSelected] = useState(null)

  const featured = t.projects.items.filter((p) => p.featured)
  const secondary = t.projects.items.filter((p) => !p.featured)

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [selected])

  return (
    <section id="work" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.26em] text-[#c8e76a] uppercase">
            {t.projects.eyebrow}
          </p>
          <MaskReveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {t.projects.title}
            </h2>
          </MaskReveal>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Row 1: Two Large Visual Flagship Cards (CineFlix + Kukula POS) */}
        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((project) => (
            <SpotlightCard
              key={project.id}
              className="group flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#0c0c10] transition duration-300 hover:border-white/25"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  data-cursor="VER ↗"
                  className="block w-full overflow-hidden bg-[#050507] p-3 pb-0 text-left"
                >
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                </button>

                <div className="relative z-20 p-6 pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#c8e76a]">
                        {project.role}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold tracking-tight">
                        {project.title}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300">
                      {project.tech[0]}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.tagline}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.slice(0, 2).map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                      >
                        <Check size={13} className="mt-0.5 shrink-0 text-[#c8e76a]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative z-20 flex items-center justify-between gap-3 border-t border-white/[0.06] px-6 py-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/12 px-3 py-1.5 font-mono text-[11px] font-semibold text-zinc-200 transition hover:border-white/35"
                  >
                    <Info size={12} />
                    <span>{t.projects.detailsBtn}</span>
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="GITHUB ↗"
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#050507] transition hover:bg-[#c8e76a]"
                  >
                    <GithubIcon size={12} />
                    <span>{t.projects.codeBtn}</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Row 2: 4 Compact Visual Gallery Cards */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {secondary.map((project) => (
            <SpotlightCard
              key={project.id}
              className="group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0c0c10] transition duration-300 hover:-translate-y-1 hover:border-white/25"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  data-cursor="VER"
                  className="block w-full overflow-hidden bg-[#050507] text-left"
                >
                  {project.isMobile ? (
                    <div className="flex h-44 items-center justify-center bg-gradient-to-br from-zinc-900 to-[#050507] p-3">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-auto rounded-lg border border-white/15 object-contain transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}
                </button>

                <div className="relative z-20 p-4">
                  <p className="font-mono text-[10px] font-semibold text-[#c8e76a]">
                    {project.role}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-zinc-400">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <div className="relative z-20 flex items-center justify-between border-t border-white/[0.06] px-4 py-3">
                <span className="font-mono text-[10px] text-zinc-500">
                  {project.tech.slice(0, 2).join(" · ")}
                </span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-[#c8e76a] hover:text-[#c8e76a]"
                >
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* On-Demand Minimal Glass Modal (keeps main page text-free!) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0c0c10] shadow-2xl"
            >
              <div className="relative bg-[#050507] p-3">
                {selected.isMobile ? (
                  <div className="flex h-60 items-center justify-center rounded-2xl bg-zinc-950 p-3">
                    <img
                      src={selected.image}
                      alt={selected.title}
                      className="h-full w-auto rounded-xl border border-white/15 object-contain"
                    />
                  </div>
                ) : (
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="w-full rounded-2xl border border-white/10 object-contain"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-md hover:bg-black"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-6">
                <p className="font-mono text-[11px] font-semibold text-[#c8e76a]">
                  {t.projects.modal.role}: {selected.role}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold">
                  {selected.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{selected.tagline}</p>

                <ul className="mt-5 space-y-2.5">
                  {selected.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check size={15} className="mt-0.5 shrink-0 text-[#c8e76a]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {selected.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-btn inline-flex items-center gap-2 rounded-full border border-white bg-white px-5 py-2.5 font-mono text-xs font-bold text-[#050507]"
                  >
                    <GithubIcon size={14} />
                    <span>{t.projects.modal.openRepo}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

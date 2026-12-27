import { useMemo, useState } from "react"
import { ArrowUpRight, GitMerge } from "lucide-react"
import { profileMeta } from "../data/content"
import { GithubIcon } from "./BrandIcons"
import { MaskReveal, SpotlightCard } from "./MotionPrimitives"

function getCellColor(count) {
  if (count === 0) return "bg-zinc-900"
  if (count <= 5) return "bg-[#2c3d18]"
  if (count <= 20) return "bg-[#4f7222]"
  if (count <= 60) return "bg-[#93c23a]"
  return "bg-[#c8e76a]"
}

export function OpenSourceVisual({ lang, t, githubData }) {
  const { stats, weeks, prs: allPrs, isLive } = githubData
  const [filter, setFilter] = useState("all")
  const [hoverCount, setHoverCount] = useState(null)

  const filterKeys = ["all", "backend", "security", "web3", "frontend"]

  const prs = useMemo(() => {
    const list =
      filter === "all"
        ? allPrs
        : allPrs.filter((pr) => pr.category === filter)
    return list.slice(0, 6)
  }, [filter, allPrs])

  return (
    <section id="opensource" className="scroll-mt-20 border-t border-white/[0.06] py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.26em] text-[#c8e76a] uppercase">
              {t.opensource.eyebrow}
            </p>
            <MaskReveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                {t.opensource.title}
              </h2>
            </MaskReveal>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t.opensource.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filterKeys.map((key) => {
              const active = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                    active
                      ? "border-white bg-white text-[#050507]"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {t.opensource.filters[key]}
                </button>
              )
            })}
          </div>
        </div>

        {/* Sleek Verified 26-Week GitHub Heatmap */}
        <div className="mb-8 rounded-3xl border border-white/[0.08] bg-[#0c0c10] p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
              {isLive && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#c8e76a]/15 px-2 py-0.5 text-[10px] font-bold text-[#c8e76a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c8e76a] animate-pulse-soft" />
                  LIVE
                </span>
              )}
              {hoverCount !== null
                ? `${hoverCount} ${t.opensource.contributionsWord}`
                : t.opensource.heatmapLabel}
            </span>

            <div className="flex items-center gap-4 font-mono text-xs">
              <span>
                <strong className="text-[#c8e76a]">
                  {stats.annualContributions.toLocaleString("en-US")}
                </strong>{" "}
                <span className="text-zinc-500">1Y</span>
              </span>
              <span>
                <strong className="text-white">{stats.mergedPrs}+</strong>{" "}
                <span className="text-zinc-500">PRs</span>
              </span>
              <span>
                <strong className="text-white">{stats.externalRepos}</strong>{" "}
                <span className="text-zinc-500">REPOS</span>
              </span>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="inline-grid min-w-full grid-flow-col grid-rows-7 gap-1.5">
              {weeks.flatMap((week, wIdx) =>
                week.map((count, dIdx) => (
                  <button
                    key={`${wIdx}-${dIdx}`}
                    type="button"
                    aria-label={`${count} ${t.opensource.contributionsWord}`}
                    onMouseEnter={() => setHoverCount(count)}
                    onMouseLeave={() => setHoverCount(null)}
                    className={`h-3.5 w-3.5 rounded-[3px] transition-transform duration-150 hover:scale-125 sm:h-4 sm:w-4 ${getCellColor(
                      count,
                    )}`}
                  />
                )),
              )}
            </div>
          </div>
        </div>

        {/* 6 Crisp, Scannable PR Cards (zero text wall!) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {prs.map((pr) => (
            <a
              key={pr.id}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PR ↗"
              className="block"
            >
              <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0c0c10] p-5 transition duration-200 hover:-translate-y-1 hover:border-white/25">
                <div className="relative z-20">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-xs font-semibold text-zinc-300">
                      {pr.org}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#c8e76a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#c8e76a]">
                      <GitMerge size={10} />#{pr.number}
                    </span>
                  </div>

                  <p className="mb-2 truncate font-mono text-[10px] text-zinc-500">
                    {pr.repo}
                  </p>

                  <h3 className="font-display text-base font-bold leading-snug text-zinc-100 group-hover:text-white">
                    {pr.title[lang]}
                  </h3>

                  {pr.summary?.[lang] && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {pr.summary[lang]}
                    </p>
                  )}
                </div>

                <div className="relative z-20 mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {pr.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8e76a]"
                  />
                </div>
              </SpotlightCard>
            </a>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={profileMeta.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="GITHUB ↗"
            className="liquid-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-mono text-xs font-bold text-zinc-100"
          >
            <GithubIcon size={15} />
            <span>
              {lang === "es"
                ? `Ver los ${stats.mergedPrs}+ PRs en GitHub`
                : `View all ${stats.mergedPrs}+ PRs on GitHub`}
            </span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}

import { Award, Globe2, GraduationCap } from "lucide-react"
import { MaskReveal, SpotlightCard } from "./MotionPrimitives"

const BADGE_ICONS = [Award, GraduationCap, Globe2]

export function ExperienceBento({ t }) {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-white/[0.06] py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.26em] text-[#c8e76a] uppercase">
            {t.experience.eyebrow}
          </p>
          <MaskReveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {t.experience.title}
            </h2>
          </MaskReveal>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.experience.subtitle}
          </p>
        </div>

        {/* 3 Compact Role Cards */}
        <div className="grid gap-5 lg:grid-cols-3">
          {t.experience.roles.map((item) => (
            <SpotlightCard
              key={item.company}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0c0c10] p-6 transition hover:border-white/20"
            >
              <div className="relative z-20">
                <div className="mb-4 flex items-center justify-between font-mono text-[11px]">
                  <span className="font-bold text-[#c8e76a]">{item.company}</span>
                  <span className="text-zinc-500">{item.period}</span>
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {item.role}
                </h3>
                <ul className="mt-3 space-y-2">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400 sm:text-[13px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8e76a]"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-20 mt-6 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* 3 Sleek Credential Badges */}
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {t.experience.badges.map((badge, idx) => {
            const Icon = BADGE_ICONS[idx]
            return (
              <div
                key={badge.title}
                className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0c0c10] px-5 py-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#c8e76a]">
                  <Icon size={20} />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-white">
                    {badge.title}
                  </p>
                  <p className="truncate font-mono text-[11px] text-zinc-500">
                    {badge.sub}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

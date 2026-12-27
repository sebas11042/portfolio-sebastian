import { stackPods } from "../data/content"
import { MaskReveal, SpotlightCard } from "./MotionPrimitives"

export function VisualStack({ lang, t }) {
  return (
    <section id="stack" className="scroll-mt-20 border-t border-white/[0.06] py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.26em] text-[#c8e76a] uppercase">
            {t.stack.eyebrow}
          </p>
          <MaskReveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {t.stack.title}
            </h2>
          </MaskReveal>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.stack.subtitle}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {stackPods.map((pod) => (
            <SpotlightCard
              key={pod.id}
              className="rounded-3xl border border-white/[0.08] bg-[#0c0c10] p-6"
            >
              <h3 className="relative z-20 mb-1.5 font-mono text-xs font-bold tracking-[0.18em] text-[#c8e76a] uppercase">
                {pod.title[lang]}
              </h3>
              <p className="relative z-20 mb-5 text-xs leading-relaxed text-zinc-400">
                {pod.summary[lang]}
              </p>

              <div className="relative z-20 grid grid-cols-2 gap-2.5">
                {pod.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-[#050507] px-3 py-2.5 transition duration-200 hover:-translate-y-0.5 hover:border-white/25"
                  >
                    <img
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      className={`h-5 w-5 shrink-0 object-contain ${
                        item.invert ? "invert" : ""
                      }`}
                    />
                    <span className="truncate font-mono text-xs font-medium text-zinc-200">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}

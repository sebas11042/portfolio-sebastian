import { useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ArrowDownRight, Award, Download, GitMerge, Mail } from "lucide-react"
import { EmberCanvas } from "./EmberCanvas"
import { CountUpValue, MagneticWrap } from "./MotionPrimitives"
import { GithubIcon, LinkedinIcon, TelegramIcon, XIcon } from "./BrandIcons"
import { profileMeta } from "../data/content"

export function HeroStage({ lang, t, githubStats }) {
  const [imgError, setImgError] = useState(false)
  const cvUrl = profileMeta.cvPath[lang]

  const liveMetrics = [
    {
      value: githubStats.annualContributions.toLocaleString("en-US"),
      label: t.hero.stats[0].label,
    },
    {
      value: `${githubStats.mergedPrs}+`,
      label: t.hero.stats[1].label,
    },
    {
      value: String(githubStats.externalRepos),
      label: t.hero.stats[2].label,
    },
    t.hero.stats[3],
  ]

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 200, damping: 20 })

  const onOrbMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section
      id="top"
      className="nocturne-hero-bg studio-grid relative flex min-h-screen flex-col justify-center overflow-hidden px-5 pb-14 pt-24 sm:px-6"
    >
      <EmberCanvas isDark />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Availability pill */}
        <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] font-medium text-zinc-300 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#c8e76a] animate-pulse-soft" />
          {t.hero.availability}
        </span>

        {/* 3D Floating GitHub Avatar Orb */}
        <div
          onMouseMove={onOrbMove}
          onMouseLeave={() => {
            mx.set(0)
            my.set(0)
          }}
          className="relative mb-8 flex h-44 w-44 items-center justify-center [perspective:900px] sm:h-48 sm:w-48"
        >
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="animate-orbit pointer-events-none absolute inset-0 h-full w-full"
          >
            <circle
              cx="100"
              cy="100"
              r="94"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.14"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <path
              d="M 100 6 A 94 94 0 0 1 182 54"
              fill="none"
              stroke="#c8e76a"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
            className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white/20 bg-[#0c0c10] shadow-[0_0_50px_rgba(200,231,106,0.14)] sm:h-36 sm:w-36"
          >
            <img
              src={imgError ? "/favicon.svg" : profileMeta.avatarUrl}
              alt="Sebastián Gómez GitHub Avatar"
              width={180}
              height={180}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Minimal floating chips */}
          <span className="absolute -left-14 top-5 hidden items-center gap-1.5 rounded-full border border-white/12 bg-[#0c0c10]/90 px-3 py-1 font-mono text-[10px] font-semibold text-zinc-200 shadow-lg backdrop-blur-md sm:inline-flex">
            <Award size={12} className="text-[#c8e76a]" />
            AWS AIF-C01
          </span>

          <span className="absolute -right-14 bottom-5 hidden items-center gap-1.5 rounded-full border border-white/15 bg-white px-3 py-1 font-mono text-[10px] font-bold text-[#050507] shadow-lg sm:inline-flex">
            <GitMerge size={12} />
            {githubStats.mergedPrs}+ PRs
          </span>
        </div>

        {/* Monumental Display Name */}
        <h1 className="headline-sheen font-display text-[clamp(2.6rem,7.2vw,5.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
          SEBASTIÁN GÓMEZ
        </h1>

        {/* Crisp 1-line tagline (zero text wall!) */}
        <p className="mt-4 font-display text-lg font-medium text-zinc-200 sm:text-2xl">
          {t.hero.tagline}
        </p>

        <p className="mt-2.5 font-mono text-xs tracking-wider text-zinc-500 sm:text-sm">
          {t.hero.subline}
        </p>

        {/* Clean 2-button CTA row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticWrap>
            <a
              href="#work"
              data-cursor="EXPLORAR"
              className="liquid-btn group inline-flex items-center gap-2 rounded-full border border-white bg-white px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#050507]"
            >
              <span>{t.hero.ctaWork}</span>
              <ArrowDownRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </MagneticWrap>

          <MagneticWrap>
            <a
              href={cvUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PDF ↗"
              className="liquid-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-100"
            >
              <Download size={15} />
              <span>{t.hero.ctaCv}</span>
            </a>
          </MagneticWrap>
        </div>

        {/* Minimal Social Dock */}
        <div className="mt-7 flex items-center gap-2.5">
          {[
            { href: profileMeta.github, label: "GitHub", Icon: GithubIcon, ext: true },
            { href: profileMeta.linkedin, label: "LinkedIn", Icon: LinkedinIcon, ext: true },
            { href: profileMeta.telegram, label: "Telegram", Icon: TelegramIcon, ext: true },
            { href: profileMeta.x, label: "X", Icon: XIcon, ext: true },
            { href: `mailto:${profileMeta.email}`, label: "Email", Icon: Mail, ext: false },
          ].map(({ href, label, Icon, ext }) => (
            <a
              key={label}
              href={href}
              target={ext ? "_blank" : undefined}
              rel={ext ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:-translate-y-0.5 hover:border-[#c8e76a]/60 hover:text-white"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        {/* Airy 4-number telemetry bar */}
        <div className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-3 rounded-3xl border border-white/[0.08] bg-[#0b0b0f]/80 p-4 backdrop-blur-md sm:grid-cols-4">
          {liveMetrics.map((stat, i) => (
            <div key={stat.label} className="px-2 py-1 text-center">
              <p
                className={`font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${
                  i === 0 ? "text-[#c8e76a]" : "text-white"
                }`}
              >
                <CountUpValue value={stat.value} />
              </p>
              <p className="mt-0.5 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

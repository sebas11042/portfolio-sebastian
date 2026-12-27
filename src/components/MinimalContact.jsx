import { useState } from "react"
import { ArrowUp, Check, Copy, Download, Mail } from "lucide-react"
import { profileMeta } from "../data/content"
import { GithubIcon, LinkedinIcon, TelegramIcon, XIcon } from "./BrandIcons"
import { MagneticWrap, MaskReveal } from "./MotionPrimitives"

export function MinimalContact({ lang, t }) {
  const [copied, setCopied] = useState(false)
  const cvUrl = profileMeta.cvPath[lang]

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileMeta.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profileMeta.email}`
    }
  }

  return (
    <footer className="border-t border-white/[0.07] bg-[#050507] pb-10 pt-24">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
        <MaskReveal>
          <h2 className="headline-sheen font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
            {t.contact.title}
          </h2>
        </MaskReveal>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
          {t.contact.subtitle}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <MagneticWrap>
            <button
              type="button"
              onClick={copyEmail}
              data-cursor="COPIAR"
              className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 font-mono text-xs font-bold transition ${
                copied
                  ? "border-[#c8e76a] bg-[#c8e76a] text-[#050507]"
                  : "border-white bg-white text-[#050507] hover:bg-[#c8e76a] hover:border-[#c8e76a]"
              }`}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? t.contact.copied : profileMeta.email}</span>
            </button>
          </MagneticWrap>

          <MagneticWrap>
            <a
              href={cvUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PDF ↗"
              className="liquid-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-mono text-xs font-bold text-zinc-100"
            >
              <Download size={15} />
              <span>{t.contact.cv}</span>
            </a>
          </MagneticWrap>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2.5">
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

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 font-mono text-xs text-zinc-500 sm:flex-row">
          <span>© {new Date().getFullYear()} {profileMeta.fullName}</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-[#c8e76a]"
          >
            <span>{t.contact.top}</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  )
}

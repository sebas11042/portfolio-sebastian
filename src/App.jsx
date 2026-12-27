import { useEffect, useState } from "react"
import { MotionConfig } from "framer-motion"
import { content } from "./data/content"
import { CinematicPreloader } from "./components/CinematicPreloader"
import { TopNav } from "./components/TopNav"
import { HeroStage } from "./components/HeroStage"
import { ProjectGallery } from "./components/ProjectGallery"
import { OpenSourceVisual } from "./components/OpenSourceVisual"
import { VisualStack } from "./components/VisualStack"
import { ExperienceBento } from "./components/ExperienceBento"
import { MinimalContact } from "./components/MinimalContact"
import { StudioCursor } from "./components/MotionPrimitives"
import { useGitHubData } from "./hooks/useGitHubData"

const SECTION_IDS = ["work", "opensource", "stack", "experience"]

function getInitialLang() {
  if (typeof window === "undefined") return "es"
  const stored = window.localStorage.getItem("sg-lang")
  return stored === "en" || stored === "es" ? stored : "es"
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang)
  const [activeSection, setActiveSection] = useState("")
  const githubData = useGitHubData()
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem("sg-lang", lang)
  }, [lang])

  useEffect(() => {
    const observers = []
    const ratios = new Map()

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0)
          })
          let bestId = ""
          let bestRatio = 0
          ratios.forEach((r, k) => {
            if (r > bestRatio) {
              bestRatio = r
              bestId = k
            }
          })
          if (bestId) setActiveSection(bestId)
        },
        { threshold: [0.1, 0.25, 0.5], rootMargin: "-15% 0px -35% 0px" },
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const toggleLang = () => setLang((prev) => (prev === "es" ? "en" : "es"))

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050507] text-[#f4f4f5]">
        <CinematicPreloader />
        <StudioCursor />

        <TopNav
          lang={lang}
          toggleLang={toggleLang}
          activeSection={activeSection}
          t={t}
        />

        <main>
          <HeroStage lang={lang} t={t} githubStats={githubData.stats} />
          <ProjectGallery t={t} />
          <OpenSourceVisual lang={lang} t={t} githubData={githubData} />
          <VisualStack lang={lang} t={t} />
          <ExperienceBento t={t} />
        </main>

        <MinimalContact lang={lang} t={t} />
      </div>
    </MotionConfig>
  )
}

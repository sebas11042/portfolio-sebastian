import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function CinematicPreloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
    if (window.sessionStorage.getItem("sg-intro-seen") === "1") return false
    return true
  })
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!visible) return
    let frameId
    const start = performance.now()
    const duration = 680

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        frameId = window.requestAnimationFrame(tick)
      } else {
        window.sessionStorage.setItem("sg-intro-seen", "1")
        window.setTimeout(() => setVisible(false), 140)
      }
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.58, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090b] px-6 py-8 text-[#f4f4f5] sm:px-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
            <span>SG // PORTFOLIO</span>
            <span>COSTA RICA</span>
          </div>

          <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
            <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md border border-white/15 bg-white/[0.04] font-display text-base font-extrabold tracking-tight text-[#c8e76a]">
              SG
            </span>
            <p className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
              SEBASTIÁN GÓMEZ
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.26em] text-zinc-400 uppercase">
              BUILDING END TO END
            </p>

            <div className="mt-8 h-[2px] w-full max-w-xs overflow-hidden bg-white/10">
              <div
                className="h-full bg-[#c8e76a] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between font-mono text-xs text-zinc-500">
            <span>FULL-STACK · AWS AI · OSS</span>
            <span className="font-display text-2xl font-bold text-[#f4f4f5]">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

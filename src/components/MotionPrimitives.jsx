import { useEffect, useRef, useState } from "react"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"

/* Zero-lag GPU-composited contextual cursor (desktop fine pointer only) */
export function StudioCursor() {
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false
    const isFine = window.matchMedia("(pointer: fine)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    return isFine && !reduced
  })
  const [hovered, setHovered] = useState(false)
  const [label, setLabel] = useState("")
  const [visible, setVisible] = useState(false)

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)
  const x = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.35 })
  const y = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.35 })

  useEffect(() => {
    if (!enabled) return
    const onMove = (e) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (!visible) setVisible(true)
      const target = e.target
      const labeledEl = target?.closest?.("[data-cursor]")
      const nextLabel = labeledEl?.getAttribute?.("data-cursor") || ""
      setLabel(nextLabel)
      setHovered(Boolean(nextLabel || target?.closest?.("a, button, [role='tab']")))
    }
    const onLeave = () => setVisible(false)
    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("mouseleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("mouseleave", onLeave)
    }
  }, [enabled, rawX, rawY, visible])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.14 }}
      className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      {label ? (
        <div className="rounded-full bg-[#c8e76a] px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#050507] uppercase shadow-lg">
          {label}
        </div>
      ) : (
        <div
          className={`h-5 w-5 rounded-full border transition-transform duration-150 ${
            hovered
              ? "scale-150 border-[#c8e76a] bg-[#c8e76a]/15"
              : "scale-100 border-white/35"
          }`}
        />
      )}
    </motion.div>
  )
}

/* Smooth clip-path text reveal */
export function MaskReveal({ children, delay = 0, className = "" }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/* Magnetic pull wrapper for primary CTAs */
export function MagneticWrap({ children, strength = 0.18, className = "" }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 280, damping: 20 })
  const sy = useSpring(y, { stiffness: 280, damping: 20 })

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  )
}

/* Subtle dark glass spotlight on hover */
export function SpotlightCard({ children, className = "" }) {
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false })

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setSpot({ x: e.clientX - r.left, y: e.clientY - r.top, active: true })
      }}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(255,255,255,0.06), transparent 65%)`,
        }}
      />
      {children}
    </div>
  )
}

/* Smooth numeric counter */
export function CountUpValue({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const match = String(value).match(/^([\d,]+)(.*)$/)
  const targetNum = match ? parseInt(match[1].replace(/,/g, ""), 10) : null
  const suffix = match ? match[2] : ""
  const hasComma = match ? match[1].includes(",") : false
  const [current, setCurrent] = useState(targetNum ?? value)

  useEffect(() => {
    if (!inView || targetNum === null) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const duration = 760
    const start = performance.now()
    let rafId
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      setCurrent(Math.round(targetNum * (1 - Math.pow(1 - p, 3))))
      if (p < 1) rafId = window.requestAnimationFrame(tick)
    }
    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [inView, targetNum])

  if (targetNum === null) return <span ref={ref}>{value}</span>
  return (
    <span ref={ref}>
      {hasComma ? Number(current).toLocaleString("en-US") : String(current)}
      {suffix}
    </span>
  )
}

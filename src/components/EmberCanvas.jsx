import { useEffect, useRef } from "react"

// Ultra-lightweight 60fps ambient particle canvas:
// - Pre-rendered offscreen sprite (ZERO per-frame gradient allocations)
// - Auto-pauses via IntersectionObserver when scrolled out of view
// - Balanced silver/zinc dust + subtle rare lime sparks (never visually noisy)
export function EmberCanvas({ isDark }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let animationId = null
    let isVisible = true
    let width = 0
    let height = 0

    // Pre-render 2 tiny sprites once (neutral silver + subtle lime accent)
    const makeSprite = (rgbaCenter, rgbaEdge) => {
      const off = document.createElement("canvas")
      off.width = 24
      off.height = 24
      const octx = off.getContext("2d")
      const grad = octx.createRadialGradient(12, 12, 0, 12, 12, 12)
      grad.addColorStop(0, rgbaCenter)
      grad.addColorStop(1, rgbaEdge)
      octx.fillStyle = grad
      octx.fillRect(0, 0, 24, 24)
      return off
    }

    const neutralSprite = makeSprite(
      isDark ? "rgba(244, 244, 245, 0.55)" : "rgba(24, 24, 27, 0.22)",
      isDark ? "rgba(244, 244, 245, 0)" : "rgba(24, 24, 27, 0)",
    )
    const limeSprite = makeSprite(
      isDark ? "rgba(200, 231, 106, 0.72)" : "rgba(63, 98, 18, 0.3)",
      isDark ? "rgba(200, 231, 106, 0)" : "rgba(63, 98, 18, 0)",
    )

    const spawn = (randomY = false) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 16,
      size: Math.random() * 8 + 5,
      vy: -(Math.random() * 0.42 + 0.16),
      vx: (Math.random() - 0.5) * 0.18,
      phase: Math.random() * Math.PI * 2,
      isAccent: Math.random() < 0.28, // Only ~28% lime, 72% crisp neutral silver
      alpha: Math.random() * 0.45 + 0.2,
    })

    let particles = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = canvas.parentElement?.clientWidth || window.innerWidth
      height = canvas.parentElement?.clientHeight || window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(24, Math.max(12, Math.floor(width / 70)))
      particles = Array.from({ length: count }, () => spawn(true))
    }

    resize()

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible && !reducedMotion && !animationId) {
          animationId = window.requestAnimationFrame(render)
        }
      },
      { threshold: 0.01 },
    )
    observer.observe(canvas)
    window.addEventListener("resize", resize)

    let tick = 0
    const render = () => {
      animationId = null
      if (!isVisible) return

      ctx.clearRect(0, 0, width, height)
      tick += 0.012

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (!reducedMotion) {
          p.y += p.vy
          p.x += p.vx + Math.sin(tick + p.phase) * 0.15
          if (p.y < -24) {
            particles[i] = spawn(false)
            continue
          }
        }

        const progress = Math.max(0, Math.min(1, 1 - p.y / height))
        ctx.globalAlpha = Math.sin(progress * Math.PI) * p.alpha
        const sprite = p.isAccent ? limeSprite : neutralSprite
        ctx.drawImage(sprite, p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size)
      }

      ctx.globalAlpha = 1
      if (!reducedMotion && isVisible) {
        animationId = window.requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId)
      observer.disconnect()
      window.removeEventListener("resize", resize)
    }
  }, [isDark])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

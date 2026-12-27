import { useEffect, useRef } from "react"

// Eye-catching, butter-smooth 60fps Interactive Background:
// - Flowing luminous aurora ribbons that bend gently toward the cursor
// - Interactive geometric constellation nodes with cursor-reactive lime-silver beams
// - Subtle expanding ripple rings on click
// - Zero per-frame radial gradient allocations + auto-pauses when offscreen
export function EmberCanvas() {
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

    const pointer = { x: -9999, y: -9999, active: false }
    const ripples = []

    // Pre-render 2 tiny crisp node glow sprites once
    const makeDot = (inner, outer) => {
      const off = document.createElement("canvas")
      off.width = 20
      off.height = 20
      const octx = off.getContext("2d")
      const g = octx.createRadialGradient(10, 10, 0, 10, 10, 10)
      g.addColorStop(0, inner)
      g.addColorStop(1, outer)
      octx.fillStyle = g
      octx.fillRect(0, 0, 20, 20)
      return off
    }

    const limeDot = makeDot("rgba(200, 231, 106, 0.95)", "rgba(200, 231, 106, 0)")
    const whiteDot = makeDot("rgba(244, 244, 245, 0.85)", "rgba(244, 244, 245, 0)")

    let nodes = []
    const createNodes = (w, h) => {
      const count = Math.min(46, Math.max(22, Math.floor((w * h) / 28000)))
      return Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.52,
        vy: (Math.random() - 0.5) * 0.52,
        size: i % 3 === 0 ? 11 : 7,
        isLime: i % 3 === 0,
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = canvas.parentElement?.clientWidth || window.innerWidth
      height = canvas.parentElement?.clientHeight || window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      nodes = createNodes(width, height)
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        pointer.x = x
        pointer.y = y
        pointer.active = true
      } else {
        pointer.active = false
      }
    }

    const onClick = (e) => {
      if (reducedMotion) return
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        ripples.push({ x, y, r: 8, maxR: 220, alpha: 0.45 })
        if (ripples.length > 4) ripples.shift()
      }
    }

    const onLeave = () => {
      pointer.active = false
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
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onClick, { passive: true })
    document.addEventListener("mouseleave", onLeave)

    const drawRibbon = (time, yBase, amp, freq, speed, stroke, lineWidth) => {
      ctx.beginPath()
      const step = Math.max(24, Math.floor(width / 36))
      for (let x = 0; x <= width + step; x += step) {
        let y =
          yBase +
          Math.sin(x * freq + time * speed) * amp +
          Math.cos(x * freq * 0.55 - time * speed * 0.7) * (amp * 0.45)

        if (pointer.active) {
          const dx = x - pointer.x
          const dy = y - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist < 240) {
            const influence = (1 - dist / 240) * 34
            y += dy > 0 ? influence : -influence
          }
        }

        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = stroke
      ctx.lineWidth = lineWidth
      ctx.stroke()
    }

    let time = 0
    const render = () => {
      animationId = null
      if (!isVisible) return

      ctx.clearRect(0, 0, width, height)
      time += 0.016

      // 1. Flowing luminous aurora wave ribbons
      drawRibbon(time, height * 0.34, 42, 0.0042, 1.0, "rgba(200, 231, 106, 0.16)", 1.5)
      drawRibbon(time + 1.8, height * 0.42, 54, 0.0034, 0.8, "rgba(244, 244, 245, 0.09)", 1.1)
      drawRibbon(time + 3.4, height * 0.62, 36, 0.0048, -0.75, "rgba(200, 231, 106, 0.1)", 1.2)

      // 2. Interactive synaptic constellation mesh
      const linkDist = 148
      const pointerDist = 200

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i]
        if (!reducedMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1

          if (pointer.active) {
            const dx = pointer.x - p.x
            const dy = pointer.y - p.y
            const d = Math.hypot(dx, dy)
            if (d > 24 && d < pointerDist) {
              const pull = (1 - d / pointerDist) * 0.022
              p.x += dx * pull
              p.y += dy * pull
            }
          }
        }

        // Connect neighboring nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j]
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.22
            ctx.strokeStyle =
              p.isLime || q.isLime
                ? `rgba(200, 231, 106, ${alpha})`
                : `rgba(244, 244, 245, ${alpha * 0.75})`
            ctx.lineWidth = 0.9
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }

        // Electric beam to pointer
        if (pointer.active) {
          const dP = Math.hypot(p.x - pointer.x, p.y - pointer.y)
          if (dP < pointerDist) {
            const alpha = (1 - dP / pointerDist) * 0.45
            ctx.strokeStyle = `rgba(200, 231, 106, ${alpha})`
            ctx.lineWidth = 1.15
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
          }
        }

        // Draw crisp sprite dot
        const sprite = p.isLime ? limeDot : whiteDot
        ctx.drawImage(sprite, p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size)
      }

      // 3. Expanding click shockwave ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i]
        rip.r += 4.2
        rip.alpha *= 0.96
        if (rip.r >= rip.maxR || rip.alpha < 0.01) {
          ripples.splice(i, 1)
          continue
        }
        ctx.beginPath()
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(200, 231, 106, ${rip.alpha})`
        ctx.lineWidth = 1.4
        ctx.stroke()
      }

      if (!reducedMotion && isVisible) {
        animationId = window.requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId)
      observer.disconnect()
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onClick)
      document.removeEventListener("mouseleave", onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

import { useEffect, useRef } from 'react'
import './AmbientBackground.css'

const PARTICLE_COLORS = [
  'rgba(157, 78, 221, ',
  'rgba(236, 72, 153, ',
  'rgba(168, 85, 247, ',
  'rgba(233, 213, 255, ',
]

function drawSparkle(ctx, x, y, radius, alpha, colorPrefix) {
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = `${colorPrefix}${alpha})`
  ctx.beginPath()
  // Crisp 4-point star sparkle
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI / 4) * i
    const r = i % 2 === 0 ? radius : radius * 0.28
    const px = Math.cos(angle) * r
    const py = Math.sin(angle) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export function AmbientBackground() {
  const canvasRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = null

    const setCanvasSize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    setCanvasSize()

    // Adaptive particle count keeps 60fps across desktop and mobile
    const particleCount = width < 768 ? 34 : 62
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.1 + 0.7,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.24 - 0.06,
      alpha: Math.random() * 0.55 + 0.18,
      twinkleSpeed: Math.random() * 0.015 + 0.006,
      twinklePhase: Math.random() * Math.PI * 2,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    }))

    const sparkles = []
    let lastSpawnTime = 0

    // Smooth cursor follower state
    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.35,
      x: width * 0.5,
      y: height * 0.35,
      active: false,
    }

    const handlePointerMove = (e) => {
      if (isCoarsePointer || prefersReducedMotion) return
      pointer.targetX = e.clientX
      pointer.targetY = e.clientY
      pointer.active = true

      const now = performance.now()
      if (now - lastSpawnTime > 26 && sparkles.length < 70) {
        lastSpawnTime = now
        const count = Math.random() > 0.55 ? 2 : 1
        for (let i = 0; i < count; i++) {
          sparkles.push({
            x: e.clientX + (Math.random() - 0.5) * 18,
            y: e.clientY + (Math.random() - 0.5) * 18,
            vx: (Math.random() - 0.5) * 0.9,
            vy: (Math.random() - 0.5) * 0.9 - 0.35,
            radius: Math.random() * 4.5 + 2.5,
            life: 1,
            decay: Math.random() * 0.025 + 0.018,
            rotation: Math.random() * Math.PI,
            color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
          })
        }
      }
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const renderFrame = (time) => {
      ctx.clearRect(0, 0, width, height)

      // Ambient drifting neon particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (!prefersReducedMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < -10) p.x = width + 10
          if (p.x > width + 10) p.x = -10
          if (p.y < -10) p.y = height + 10
          if (p.y > height + 10) p.y = -10
        }

        const twinkle = prefersReducedMotion
          ? 1
          : 0.58 + 0.42 * Math.sin(time * p.twinkleSpeed * 0.06 + p.twinklePhase)
        const currentAlpha = Math.max(0.08, p.alpha * twinkle)

        // Subtle outer glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 3.1, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${(currentAlpha * 0.2).toFixed(3)})`
        ctx.fill()

        // Core dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${currentAlpha.toFixed(3)})`
        ctx.fill()
      }

      // Mouse-movement sparkle trail
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i]
        s.x += s.vx
        s.y += s.vy
        s.life -= s.decay
        s.radius *= 0.985

        if (s.life <= 0) {
          sparkles.splice(i, 1)
          continue
        }

        drawSparkle(ctx, s.x, s.y, s.radius, s.life * 0.9, s.color)
      }

      // Smooth cursor-following glow orb
      if (glowRef.current && !isCoarsePointer && !prefersReducedMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.1
        pointer.y += (pointer.targetY - pointer.y) * 0.1
        glowRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`
        glowRef.current.style.opacity = pointer.active ? '1' : '0'
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    window.addEventListener('resize', setCanvasSize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)

    renderFrame(0)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', setCanvasSize)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return (
    <div className="ambient-root" aria-hidden="true">
      {/* Full-page animated dark purple/pink/violet gradient canvas */}
      <div className="ambient-gradient-base" />

      {/* Drifting aurora orbs */}
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
      <div className="ambient-orb ambient-orb-4" />

      {/* Subtle floating decorative rings */}
      <div className="ambient-ring ambient-ring-1" />
      <div className="ambient-ring ambient-ring-2" />

      {/* Soft fine grain texture overlay for depth */}
      <div className="ambient-noise" />

      {/* Cursor-following glowing purple & pink light */}
      <div ref={glowRef} className="cursor-glow" />

      {/* Canvas for floating neon particles and mouse sparkles */}
      <canvas ref={canvasRef} className="ambient-canvas" />
    </div>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import { Flame, Sparkles, ArrowDown } from 'lucide-react'
import { assetPath } from '@/lib/assets'

interface HeroScrollytellingProps {
  /** Total de frames si subes tu secuencia a public/frames/frame-001.webp ... */
  frameCount?: number
  onQuoteClick?: () => void
}

function padFrame(index: number) {
  return String(index).padStart(3, '0')
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawShirtPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number
) {
  ctx.beginPath()
  ctx.moveTo(cx - 52 * scale, cy - 125 * scale)
  // Cuello
  ctx.quadraticCurveTo(cx, cy - 95 * scale, cx + 52 * scale, cy - 125 * scale)
  // Hombro derecho y manga derecha
  ctx.lineTo(cx + 125 * scale, cy - 95 * scale)
  ctx.lineTo(cx + 175 * scale, cy - 25 * scale)
  ctx.lineTo(cx + 132 * scale, cy + 18 * scale)
  ctx.lineTo(cx + 98 * scale, cy - 18 * scale)
  // Costado derecho y ruedo
  ctx.lineTo(cx + 94 * scale, cy + 145 * scale)
  ctx.quadraticCurveTo(cx, cy + 154 * scale, cx - 94 * scale, cy + 145 * scale)
  // Costado izquierdo y manga izquierda
  ctx.lineTo(cx - 98 * scale, cy - 18 * scale)
  ctx.lineTo(cx - 132 * scale, cy + 18 * scale)
  ctx.lineTo(cx - 175 * scale, cy - 25 * scale)
  ctx.lineTo(cx - 125 * scale, cy - 95 * scale)
  ctx.closePath()
}

export function HeroScrollytelling({
  frameCount = 60,
  onQuoteClick,
}: HeroScrollytellingProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [scrollStage, setScrollStage] = useState(0)
  const [hasSequence, setHasSequence] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let cancelled = false
    let rafId = 0
    let targetProgress = 0
    let currentProgress = 0
    let lastReportedStage = -1

    // Intentamos detectar si el usuario ya subió secuencia real en /public/frames/frame-001.webp
    const images: (HTMLImageElement | null)[] = new Array(frameCount).fill(null)
    let loadedFrames = 0

    const probe = new Image()
    probe.src = assetPath('/frames/frame-001.webp')
    probe.onload = () => {
      if (cancelled) return
      setHasSequence(true)
      images[0] = probe
      loadedFrames = 1

      for (let i = 2; i <= frameCount; i++) {
        const img = new Image()
        img.src = assetPath(`/frames/frame-${padFrame(i)}.webp`)
        img.onload = () => {
          if (!cancelled) {
            images[i - 1] = img
            loadedFrames += 1
          }
        }
      }
    }

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()
    const observer = new ResizeObserver(resizeCanvas)
    observer.observe(canvas)

    const updateTarget = () => {
      const rect = section.getBoundingClientRect()
      const totalScrollable = Math.max(1, rect.height - window.innerHeight)
      const raw = -rect.top / totalScrollable
      targetProgress = Math.min(1, Math.max(0, raw))
    }

    window.addEventListener('scroll', updateTarget, { passive: true })
    updateTarget()

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const renderProceduralSublimation = (
      width: number,
      height: number,
      progress: number,
      time: number
    ) => {
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2 + 6
      const baseScale = Math.min(width / 420, height / 380) * 0.92
      const floatY = prefersReducedMotion ? 0 : Math.sin(time * 0.002) * 5
      const tilt = (progress - 0.5) * 0.08

      // Aura de estudio detrás del producto
      const glow = ctx.createRadialGradient(
        cx,
        cy + floatY,
        12,
        cx,
        cy + floatY,
        210 * baseScale
      )
      glow.addColorStop(0, `rgba(34, 211, 238, ${0.14 + progress * 0.22})`)
      glow.addColorStop(0.55, `rgba(236, 72, 153, ${0.06 + progress * 0.16})`)
      glow.addColorStop(1, 'rgba(1, 22, 30, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      ctx.save()
      ctx.translate(cx, cy + floatY)
      ctx.rotate(tilt)

      // Sombra suave debajo de la prenda
      ctx.save()
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)'
      ctx.filter = 'blur(16px)'
      ctx.beginPath()
      ctx.ellipse(0, 168 * baseScale, 92 * baseScale, 14 * baseScale, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // 1. Base blanca de la franela (tela poliéster virgen)
      drawShirtPath(ctx, 0, 0, baseScale)
      const fabricGrad = ctx.createLinearGradient(
        -120 * baseScale,
        -120 * baseScale,
        120 * baseScale,
        150 * baseScale
      )
      fabricGrad.addColorStop(0, '#f8fafc')
      fabricGrad.addColorStop(0.5, '#e2e8f0')
      fabricGrad.addColorStop(1, '#cbd5e1')
      ctx.fillStyle = fabricGrad
      ctx.fill()

      ctx.lineWidth = 1.5
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)'
      ctx.stroke()

      // 2. Clip dentro de la franela para revelar la sublimación con el scroll
      ctx.save()
      drawShirtPath(ctx, 0, 0, baseScale)
      ctx.clip()

      const revealTop = 160 * baseScale - progress * 305 * baseScale

      // Arte sublimado vibrante que sube desde abajo hacia arriba
      ctx.beginPath()
      ctx.rect(
        -200 * baseScale,
        revealTop,
        400 * baseScale,
        350 * baseScale
      )
      ctx.clip()

      const subGrad = ctx.createLinearGradient(
        -110 * baseScale,
        -130 * baseScale,
        110 * baseScale,
        150 * baseScale
      )
      subGrad.addColorStop(0, '#0891b2')
      subGrad.addColorStop(0.35, '#6366f1')
      subGrad.addColorStop(0.68, '#ec4899')
      subGrad.addColorStop(1, '#f97316')
      ctx.fillStyle = subGrad
      ctx.fillRect(
        -200 * baseScale,
        -160 * baseScale,
        400 * baseScale,
        340 * baseScale
      )

      // Ondas artísticas y destellos dentro del estampado sublimado
      ctx.globalAlpha = 0.28
      for (let i = 0; i < 4; i++) {
        ctx.beginPath()
        ctx.arc(
          (-55 + i * 38) * baseScale,
          (-35 + (i % 2) * 55) * baseScale,
          (58 + i * 12) * baseScale,
          0,
          Math.PI * 2
        )
        ctx.fillStyle = i % 2 === 0 ? '#22d3ee' : '#fde047'
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // Emblema central "SUBLYMA" sobre el pecho
      ctx.save()
      drawRoundedRect(
        ctx,
        -56 * baseScale,
        -38 * baseScale,
        112 * baseScale,
        44 * baseScale,
        10 * baseScale
      )
      ctx.fillStyle = 'rgba(1, 22, 30, 0.55)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'
      ctx.lineWidth = 1.2
      ctx.stroke()

      ctx.fillStyle = '#ffffff'
      ctx.font = `800 ${Math.max(10, Math.round(13 * baseScale))}px system-ui, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('SUBLYMA', 0, -20 * baseScale)
      ctx.fillStyle = '#67e8f9'
      ctx.font = `700 ${Math.max(8, Math.round(8.5 * baseScale))}px system-ui, sans-serif`
      ctx.fillText('HD 200°C FUSIÓN', 0, -6 * baseScale)
      ctx.restore()

      ctx.restore() // fin clip revelación

      // 3. Línea térmica brillante justo en el borde donde ocurre la sublimación
      if (progress > 0.03 && progress < 0.97) {
        ctx.save()
        drawShirtPath(ctx, 0, 0, baseScale)
        ctx.clip()

        const heatGrad = ctx.createLinearGradient(
          0,
          revealTop - 16 * baseScale,
          0,
          revealTop + 16 * baseScale
        )
        heatGrad.addColorStop(0, 'rgba(249, 115, 22, 0)')
        heatGrad.addColorStop(0.5, 'rgba(251, 146, 60, 0.95)')
        heatGrad.addColorStop(1, 'rgba(249, 115, 22, 0)')
        ctx.fillStyle = heatGrad
        ctx.fillRect(
          -190 * baseScale,
          revealTop - 16 * baseScale,
          380 * baseScale,
          32 * baseScale
        )
        ctx.restore()
      }

      ctx.restore()
    }

    const renderSequenceFrame = (
      width: number,
      height: number,
      progress: number
    ) => {
      const idx = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(progress * (frameCount - 1)))
      )
      // Si ese frame aún no cargó, busca el más cercano ya cargado
      let img = images[idx]
      if (!img) {
        for (let offset = 1; offset < frameCount; offset++) {
          if (idx - offset >= 0 && images[idx - offset]) {
            img = images[idx - offset]
            break
          }
          if (idx + offset < frameCount && images[idx + offset]) {
            img = images[idx + offset]
            break
          }
        }
      }
      if (!img) return

      ctx.clearRect(0, 0, width, height)
      const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight)
      const canvasRatio = width / Math.max(1, height)
      let drawW = width
      let drawH = height
      let offsetX = 0
      let offsetY = 0

      if (imgRatio > canvasRatio) {
        drawW = height * imgRatio
        offsetX = (width - drawW) / 2
      } else {
        drawH = width / imgRatio
        offsetY = (height - drawH) / 2
      }
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH)
    }

    const tick = (time: number) => {
      if (cancelled) return

      const lerpFactor = prefersReducedMotion ? 1 : 0.12
      currentProgress += (targetProgress - currentProgress) * lerpFactor

      const rect = canvas.getBoundingClientRect()
      if (hasSequence && loadedFrames > 0) {
        renderSequenceFrame(rect.width, rect.height, currentProgress)
      } else {
        renderProceduralSublimation(rect.width, rect.height, currentProgress, time)
      }

      const nextStage = currentProgress < 0.34 ? 0 : currentProgress < 0.68 ? 1 : 2
      if (nextStage !== lastReportedStage) {
        lastReportedStage = nextStage
        setScrollStage(nextStage)
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', updateTarget)
      observer.disconnect()
    }
  }, [frameCount, hasSequence])

  const stages = [
    {
      tag: '01 · TELA VIRGEN',
      title: 'Prenda lista para transformar',
      desc: 'Poliéster de alta densidad preparado para absorber color puro.',
      badge: '0% relieve',
    },
    {
      tag: '02 · FUSIÓN TÉRMICA 200 °C',
      title: 'La tinta se convierte en gas',
      desc: 'El diseño penetra los poros de la fibra: nunca queda pegado encima.',
      badge: 'Colores HD',
    },
    {
      tag: '03 · RESULTADO SUBLYMA',
      title: 'Imposible de agrietar o borrar',
      desc: 'Lavada tras lavada mantiene el brillo intacto con tacto cero.',
      badge: 'Duración extrema',
    },
  ]

  const active = stages[scrollStage]

  return (
    <section
      ref={sectionRef}
      aria-label="Experiencia interactiva de sublimación"
      className="relative h-[185vh] w-full"
    >
      <div className="sticky top-16 mx-auto flex h-[calc(100dvh-4.5rem)] max-w-5xl flex-col justify-between overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-b from-[#031d27]/95 via-[#01161e]/95 to-[#061826]/95 p-4 shadow-[0_20px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-8">
        {/* Encabezado editorial estilo lujo */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">
            <Flame className="size-3.5 text-orange-400" />
            <span>{active.tag}</span>
          </div>
          <div className="flex items-center gap-1.5">
            {stages.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === scrollStage
                    ? 'w-7 bg-gradient-to-r from-cyan-400 to-pink-500'
                    : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Escenario central 60 FPS */}
        <div className="relative my-2 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(8,145,178,0.18),rgba(1,22,30,0.9)_72%)]">
          <canvas
            ref={canvasRef}
            className="h-full w-full"
            aria-label="Animación de sublimación térmica controlada por scroll"
          />

          {/* Etiquetas flotantes estilo estudio */}
          <div className="pointer-events-none absolute left-3 top-3 rounded-xl border border-white/15 bg-[#01161e]/75 px-3 py-1.5 backdrop-blur-md sm:left-5 sm:top-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Acabado
            </p>
            <p className="text-xs font-bold text-white">{active.badge}</p>
          </div>

          <div className="pointer-events-none absolute bottom-3 right-3 rounded-xl border border-pink-400/25 bg-[#01161e]/75 px-3 py-1.5 text-right backdrop-blur-md sm:bottom-5 sm:right-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-pink-300">
              Sublyma Style
            </p>
            <p className="text-xs font-bold text-white">200 °C · HD</p>
          </div>
        </div>

        {/* Pie editorial + CTA */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg space-y-1">
            <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              {active.title}
            </h3>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {active.desc}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-300/80">
              <ArrowDown className="size-3.5 animate-bounce" />
              Desliza para sublimar
            </span>
            {onQuoteClick && (
              <button
                onClick={onQuoteClick}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-pink-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <Sparkles className="size-3.5" />
                Personalizar
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

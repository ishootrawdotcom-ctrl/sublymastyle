'use client'

import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, Flame, Layers, ShieldCheck, Sparkles } from 'lucide-react'

export function QualityLayers() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [explode, setExplode] = useState(0.65)
  const [manualOverride, setManualOverride] = useState(false)
  const [mode, setMode] = useState<'sublyma' | 'common'>('sublyma')

  useEffect(() => {
    if (manualOverride) return
    const el = containerRef.current
    if (!el) return

    let rafId = 0

    const updateOnScroll = () => {
      rafId = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      // 0 cuando entra por abajo, 1 cuando está en el centro/arriba
      const progress = 1 - Math.min(1, Math.max(0, (rect.top - vh * 0.18) / (vh * 0.65)))
      setExplode(Number(progress.toFixed(3)))
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateOnScroll)
    }

    updateOnScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [manualOverride])

  const sublymaLayers = [
    {
      title: 'Sellado Térmico UV',
      subtitle: 'Brillo HD intacto tras +100 lavadas',
      badge: '0% grietas',
      border: 'border-cyan-400/60',
      bg: 'from-cyan-500/25 via-sky-500/15 to-transparent',
      glow: 'shadow-[0_12px_35px_rgba(34,211,238,0.25)]',
    },
    {
      title: 'Tinta Gasificada a 200 °C',
      subtitle: 'La tinta se funde DENTRO de la fibra',
      badge: 'Tacto cero',
      border: 'border-pink-400/60',
      bg: 'from-pink-500/30 via-purple-500/20 to-orange-400/15',
      glow: 'shadow-[0_12px_35px_rgba(236,72,153,0.28)]',
    },
    {
      title: 'Fibra Poliéster Micro-Porosa',
      subtitle: 'Absorbe el pigmento sin relieve plástico',
      badge: 'Transpirable',
      border: 'border-white/30',
      bg: 'from-slate-100/20 via-slate-300/10 to-transparent',
      glow: 'shadow-[0_10px_28px_rgba(255,255,255,0.1)]',
    },
  ]

  const commonLayers = [
    {
      title: 'Capa Plástica Superficial',
      subtitle: 'Queda pegada encima: se siente gruesa y acartonada',
      badge: 'Se agrieta',
      border: 'border-rose-500/60',
      bg: 'from-rose-600/30 via-amber-700/20 to-transparent',
      glow: 'shadow-[0_12px_30px_rgba(244,63,94,0.22)]',
    },
    {
      title: 'Pegamento Térmico Débil',
      subtitle: 'Con lavadas y calor empieza a levantarse en las esquinas',
      badge: 'Se despega',
      border: 'border-amber-500/50',
      bg: 'from-amber-600/25 via-slate-700/20 to-transparent',
      glow: 'shadow-[0_10px_25px_rgba(245,158,11,0.18)]',
    },
    {
      title: 'Tela Sin Fusión Real',
      subtitle: 'El diseño nunca entra al tejido, solo tapa los poros',
      badge: 'Da calor',
      border: 'border-slate-500/40',
      bg: 'from-slate-600/25 via-slate-800/30 to-transparent',
      glow: 'shadow-none',
    },
  ]

  const activeLayers = mode === 'sublyma' ? sublymaLayers : commonLayers

  return (
    <section
      ref={containerRef}
      id="calidad"
      className="mx-auto w-full max-w-5xl scroll-mt-24 rounded-3xl border border-cyan-400/20 bg-gradient-to-b from-[#041f2b]/95 via-[#01161e]/95 to-[#061826]/95 p-5 shadow-2xl sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
            <Layers className="size-3.5 text-pink-400" />
            Ingeniería Textil · Rayos X
          </p>
          <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            ¿Por qué nuestro estampado{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-300 bg-clip-text text-transparent">
              nunca se cae?
            </span>
          </h3>
          <p className="max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
            Desliza para separar las capas en 3D y compara nuestra fusión térmica a 200 °C frente a un estampado común.
          </p>
        </div>

        {/* Selector Sublyma vs Estampado común */}
        <div className="inline-flex rounded-2xl border border-white/15 bg-[#01161e] p-1">
          <button
            type="button"
            onClick={() => setMode('sublyma')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              mode === 'sublyma'
                ? 'bg-gradient-to-r from-cyan-500 to-pink-500 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="size-3.5" />
            Sublyma Style
          </button>
          <button
            type="button"
            onClick={() => setMode('common')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              mode === 'common'
                ? 'bg-rose-500/80 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <AlertTriangle className="size-3.5" />
            Estampado Común
          </button>
        </div>
      </div>

      {/* Escenario Isométrico 3D */}
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
        <div
          className="relative flex h-[310px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.14),rgba(1,22,30,0.95)_70%)] sm:h-[340px]"
          style={{ perspective: '1000px' }}
        >
          {/* Glow térmico central */}
          <div
            className={`pointer-events-none absolute size-52 rounded-full blur-3xl transition-colors duration-500 ${
              mode === 'sublyma' ? 'bg-cyan-500/20' : 'bg-rose-500/15'
            }`}
            aria-hidden="true"
          />

          <div
            className="relative h-44 w-56 sm:w-64"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {activeLayers.map((layer, idx) => {
              // Capa 0 arriba, Capa 2 abajo
              const centerOffset = 1 - idx
              const separation = explode * 66
              const translateY = -centerOffset * separation
              const translateZ = centerOffset * (explode * 42)
              const crackClass =
                mode === 'common' && idx === 0
                  ? 'border-dashed'
                  : ''

              return (
                <div
                  key={layer.title}
                  className={`absolute inset-0 flex flex-col justify-between rounded-2xl border bg-gradient-to-br p-4 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${layer.border} ${layer.bg} ${layer.glow} ${crackClass}`}
                  style={{
                    transform: `translateY(${translateY}px) translateZ(${translateZ}px) rotateX(56deg) rotateZ(-28deg)`,
                    transformStyle: 'preserve-3d',
                    willChange: 'transform',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                      Capa 0{idx + 1}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        mode === 'sublyma'
                          ? 'bg-cyan-400/20 text-cyan-200'
                          : 'bg-rose-500/25 text-rose-200'
                      }`}
                    >
                      {layer.badge}
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-extrabold text-white">
                      {layer.title}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Controles y explicación técnica */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#01161e]/80 p-4">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-200">
                Separación 3D de capas
              </span>
              <span className="font-extrabold text-cyan-300">
                {Math.round(explode * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(explode * 100)}
              onChange={(e) => {
                setManualOverride(true)
                setExplode(Number(e.target.value) / 100)
              }}
              aria-label="Separación 3D de capas"
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-cyan-950 accent-cyan-400"
            />
            <div className="mt-2 flex justify-between text-[10px] font-semibold text-slate-400">
              <button
                type="button"
                onClick={() => {
                  setManualOverride(true)
                  setExplode(0)
                }}
                className="hover:text-cyan-300"
              >
                Prenda unida
              </button>
              <button
                type="button"
                onClick={() => setManualOverride(false)}
                className="text-cyan-300 hover:underline"
              >
                Modo automático con scroll
              </button>
              <button
                type="button"
                onClick={() => {
                  setManualOverride(true)
                  setExplode(1)
                }}
                className="hover:text-pink-300"
              >
                Explosión total
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {activeLayers.map((layer, idx) => (
              <div
                key={layer.title}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <div
                  className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                    mode === 'sublyma'
                      ? 'bg-cyan-500/20 text-cyan-300'
                      : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-white">
                      {layer.title}
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      {layer.badge}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                    {layer.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-orange-400/25 bg-orange-400/10 px-3.5 py-2.5 text-xs text-orange-100">
            {mode === 'sublyma' ? (
              <>
                <Flame className="size-4 shrink-0 text-orange-400" />
                <span>
                  En <strong>Sublyma Style</strong> también trabajamos DTF premium para franelas negras y 100% algodón.
                </span>
              </>
            ) : (
              <>
                <Sparkles className="size-4 shrink-0 text-rose-300" />
                <span>
                  Cambia arriba a <strong>Sublyma Style</strong> para ver la diferencia al instante.
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

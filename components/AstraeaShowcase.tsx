'use client'

import { useState } from 'react'
import { ArrowUpRight, Flame, Sparkles } from 'lucide-react'
import { assetPath } from '@/lib/assets'

interface AstraeaShowcaseProps {
  onSelectProduct: (productName: string) => void
}

const SHIRT_ITEMS = [
  {
    code: '01 · SUBLIMACIÓN TACTO CERO',
    title: 'León Acuarela HD',
    subtitle: 'Poliéster blanco premium',
    description:
      'Tinta fusionada directamente dentro de la fibra. Cero relieve al tacto, colores vibrantes que jamás se agrietan.',
    image: '/showcase/shirt-leon.png',
    badge: 'Sublimación 200 °C',
    accent: 'from-cyan-400/25 via-sky-500/10 to-transparent',
    borderHover: 'hover:border-cyan-400/50',
  },
  {
    code: '02 · IMPRESIÓN DTF NEÓN',
    title: 'Dragon Ball Z Cyber',
    subtitle: 'Algodón negro de alto contraste',
    description:
      'Estampado elástico de ultra definición sobre franelas oscuras. Colores neón nítidos y suavidad al movimiento.',
    image: '/showcase/shirt-dbz.png',
    badge: 'DTF Alta Definición',
    accent: 'from-sky-400/25 via-indigo-500/15 to-transparent',
    borderHover: 'hover:border-sky-400/50',
  },
  {
    code: '03 · EDICIÓN COLECCIONISTA',
    title: 'Goku God Aura',
    subtitle: 'Detalle fotográfico extremo',
    description:
      'Degradados incandescentes y negros profundos sin bordes blancos. Ideal para marcas urbanas y regalos únicos.',
    image: '/showcase/shirt-goku.png',
    badge: 'DTF Studio Pro',
    accent: 'from-rose-500/25 via-orange-500/15 to-transparent',
    borderHover: 'hover:border-rose-400/50',
  },
] as const

function TiltShowcaseCard({
  item,
  onSelect,
}: {
  item: (typeof SHIRT_ITEMS)[number]
  onSelect: (name: string) => void
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })

  function handleMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
    })
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })
  }

  return (
    <article
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#04141c]/90 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-colors ${item.borderHover}`}
    >
      {/* Reflejo especular dinámico estilo estudio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle 280px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.14), transparent 70%)`,
        }}
      />

      {/* Foto real con encuadre editorial */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#020c11]">
        <img
          src={assetPath(item.image)}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
        />

        {/* Viñeta oscura elegante estilo Astraea */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-t from-[#04141c] via-[#04141c]/20 to-transparent`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-60 mix-blend-screen`}
        />

        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-[#01161e]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200 backdrop-blur-md">
            {item.badge}
          </span>
        </div>
      </div>

      {/* Contenido editorial */}
      <div className="relative z-10 -mt-8 flex flex-1 flex-col justify-between space-y-4 p-5 sm:p-6">
        <div className="space-y-1.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
            {item.code}
          </p>
          <h4 className="text-xl font-extrabold tracking-tight text-white">
            {item.title}
          </h4>
          <p className="text-xs font-semibold text-cyan-300">{item.subtitle}</p>
          <p className="pt-1 text-xs leading-relaxed text-slate-300">
            {item.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(`Franela personalizada estilo ${item.title}`)}
          className="inline-flex w-full items-center justify-between rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-bold text-white transition hover:border-cyan-400/60 hover:bg-cyan-500/15"
        >
          <span>Quiero una franela así</span>
          <ArrowUpRight className="size-4 text-cyan-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  )
}

export function AstraeaShowcase({ onSelectProduct }: AstraeaShowcaseProps) {
  return (
    <section
      id="coleccion"
      className="mx-auto w-full max-w-6xl scroll-mt-24 space-y-8"
    >
      {/* Cabecera editorial tipo Astraea */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-cyan-300">
            <Sparkles className="size-3.5 text-pink-400" />
            Trabajos Reales · Sublyma Style
          </p>
          <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            No es un diseño más.{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-pink-400 to-orange-300 bg-clip-text text-transparent">
              Es otra calidad.
            </span>
          </h3>
        </div>

        <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
          Acabados reales en sublimación textil y DTF de alta definición. Lo que ves en pantalla es exactamente la nitidez que recibes en tus manos.
        </p>
      </div>

      {/* Grid de 3 tarjetas de lujo */}
      <div className="grid gap-6 md:grid-cols-3">
        {SHIRT_ITEMS.map((item) => (
          <TiltShowcaseCard
            key={item.title}
            item={item}
            onSelect={onSelectProduct}
          />
        ))}
      </div>

      {/* Banner inferior sutil */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:px-7">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-orange-400/30 bg-orange-400/10">
            <Flame className="size-5 text-orange-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">
              ¿Tienes tu propio diseño o idea para tu marca?
            </p>
            <p className="text-xs text-slate-400">
              Trabajamos desde 1 pieza personalizada hasta pedidos corporativos al mayor.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSelectProduct('Franela o Taza personalizada')}
          className="w-full shrink-0 rounded-2xl bg-gradient-to-r from-cyan-500 to-pink-500 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 sm:w-auto"
        >
          Cotizar mi idea ahora
        </button>
      </div>
    </section>
  )
}

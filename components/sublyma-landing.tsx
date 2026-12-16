'use client'

import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  ExternalLink,
  ShoppingBag,
  Calculator,
  ChevronDown,
  ChevronRight,
  Flame,
  Gift,
  Camera,
  Layers,
  Menu,
  MessageCircle,
  Music2,
  Rotate3D,
  Sparkles,
  Star,
  UserRound,
  X,
} from 'lucide-react'
import { assetPath } from '@/lib/assets'
import { HeroScrollytelling } from '@/components/HeroScrollytelling'
import { ThermalMug3D } from '@/components/ThermalMug3D'
import { Configurator3D } from '@/components/Configurator3D'
import { QualityLayers } from '@/components/QualityLayers'

const whatsappBase = 'https://wa.me/584122984248'
const instagramVideoUrl = 'https://www.instagram.com/p/DcJhS-wR2tW/'
const instagramEmbedUrl = 'https://www.instagram.com/p/DcJhS-wR2tW/embed'

const profiles = [
  {
    title: 'Empresas y Negocios',
    description:
      'Merchandising, uniformes corporativos, tazas personalizadas, pines, lanyards y medallas DTF UV.',
    icon: Building2,
    color: 'cyan',
  },
  {
    title: 'Regalos y Ocasiones',
    description:
      'Detalles emotivos y sorpresas personalizadas para cumpleaños, aniversarios y fechas especiales.',
    icon: Gift,
    color: 'pink',
  },
  {
    title: 'Estilo Personal',
    description:
      'Creaciones a medida, ropa urbana, temática de cultura pop y accesorios únicos con tu toque.',
    icon: UserRound,
    color: 'purple',
  },
]

const faqItems = [
  {
    question: '¿Qué diferencia hay entre Sublimación e Impresión DTF?',
    answer:
      'La principal diferencia radica en el tipo de tela y el acabado. La sublimación se fusiona directamente con los poros de telas de poliéster o de colores claros, dejando un acabado al tacto cero (sin textura) que nunca se cae ni se agrieta. Por su parte, la impresión DTF (Direct to Film) es un estampado de alta definición que se transfiere sobre cualquier tipo de tela (100% algodón, mezcla o poliéster) y sobre cualquier color (incluyendo franelas negras y oscuras), ofreciendo colores vibrantes, alta flexibilidad y excelente durabilidad al lavado. En Sublyma Style te asesoramos según tu proyecto para elegir la técnica ideal.',
  },
  {
    question:
      '¿Dónde hacer impresiones DTF y sublimación de alta calidad en Guacara o Valencia?',
    answer:
      'En Sublyma Style, bajo la dirección de María Fernanda, ofrecemos servicios profesionales de sublimación, impresión DTF y franelas personalizadas con entregas y atención directa en Guacara, Valencia, San Diego, Los Guayos y todo el estado Carabobo.',
  },
  {
    question:
      '¿Cuál es el mejor taller para franelas personalizadas y regalos corporativos en Carabobo?',
    answer:
      'Sublyma Style es especialista en merchandising corporativo, papelería, tazas, termos y franelas personalizadas para eventos, marcas y empresas en Carabobo, garantizando acabados de alta definición y entregas rápidas.',
  },
  {
    question: '¿Cómo puedo solicitar una cotización o hacer un pedido?',
    answer:
      'Puedes solicitar tu cotización express directamente por nuestro botón de WhatsApp (0412-2984248) o enviándonos un mensaje en nuestro Instagram @sublymastyle. Te respondemos al instante con la asesoría de María Fernanda.',
  },
]

const affiliateProducts = [
  [
    'HTV Prensa de calor para Tazas y Termos',
    'Ideal para personalizar tazas y termos con acabados profesionales.',
    'https://amzn.to/4zvzX7Z',
  ],
  [
    'VEVOR Máquina de prensa de calor para Gorras',
    'Prensa compacta para gorras personalizadas y proyectos creativos.',
    'https://amzn.to/4s2imSL',
  ],
  [
    'VEVOR Máquina de prensa de calor para Termos y Tazas',
    'Una solución versátil para trabajar diferentes tamaños y formatos.',
    'https://amzn.to/4zB3ayC',
  ],
  [
    'Máquina 3 en 1 para hacer Botones o Chapas',
    'Crea botones personalizados de manera práctica y rápida.',
    'https://amzn.to/4B1PvC9',
  ],
  [
    'Mini Prensa Térmica',
    'Perfecta para detalles pequeños, vinilo y trabajos de precisión.',
    'https://amzn.to/4dCpDCI',
  ],
  [
    'Laminadora Térmica',
    'Protege y da un acabado limpio a tus diseños y materiales.',
    'https://amzn.to/3WoMOdL',
  ],
  [
    'Encuadernadora CINCH',
    'Organiza proyectos, cuadernos y productos personalizados.',
    'https://amzn.to/4ebKVat',
  ],
  [
    'Pistola de calor',
    'Una herramienta esencial para acabados y trabajos de sublimación.',
    'https://amzn.to/4ijto2v',
  ],
  [
    'Perforadora de ojales',
    'Agrega ojales resistentes a tus proyectos textiles y creativos.',
    'https://amzn.to/4jgGRt3',
  ],
  [
    'Grapadora 360',
    'Práctica para proyectos manuales, empaques y organización.',
    'https://amzn.to/4iisMdr',
  ],
]

const reviews = [
  [
    'Carlos Mendoza',
    'Excelente atención y rapidez. Mandé a hacer tazas corporativas y quedaron impecables con calidad de primera.',
  ],
  [
    'Mariana Silva',
    'Las camisas personalizadas quedaron hermosas. El diseño y los colores son vibrantes. Súper recomendado.',
  ],
  [
    'Alejandro R.',
    'Muy profesionales y detallistas. El servicio express para nuestro negocio salvó nuestra presentación.',
  ],
  [
    'Jormary García',
    'Excelente trabajo, me encantó tanto el hoodie con la taza; quedaron perfectas.',
  ],
  [
    'Pineda S. Junexi DV.',
    'Súper recomendadísimo. Los diseños y las tazas personalizadas tienen una calidad increíble. Trabajan con excelencia.',
  ],
  ['Ashley Mendez', 'Excelente servicio, trabajo y atención.'],
  ['Viviana Suarez', 'Excelente calidad y en tiempo récord.'],
  ['Maria Flores', 'Excelente trabajo.'],
  [
    'Jimmy Yanez',
    'Excelente servicio, atención y calidad en el trabajo, recomiendo sus productos un 10 de 10.',
  ],
  [
    'Marines Reyes',
    'Excelente atención y asesoría de María Fernanda. Recomendados al 100%.',
  ],
  ['MeliPilii', 'Excelentes.'],
  [
    'Maria Flores',
    'Trabajo de alta gama, puntualidad y responsabilidad. Los precios son los más competitivos del mercado.',
  ],
  [
    'Anlery Muziotti',
    'Excelente atención, cuidado de los detalles y responsables puntuales con las fechas de entrega. Muy complacida con su trabajo. Los recomiendo.',
  ],
]

const logoUrl = assetPath('/sublyma-logo-transparent.png')
const coursePortraitUrl = assetPath('/course-portrait-transparent.png')
const heroLogoUrl = assetPath('/sublyma-style-logo.png')

function Logo() {
  return (
    <img
      src={logoUrl}
      alt="Sublyma Style"
      className="size-11 shrink-0 object-contain sm:size-12"
    />
  )
}

function QuoteModal({
  initialValue,
  onClose,
}: {
  initialValue: string
  onClose: () => void
}) {
  const [product, setProduct] = useState(initialValue)
  const [quantity, setQuantity] = useState('')
  const [details, setDetails] = useState('')

  function sendQuote() {
    const message = `Hola Sublyma Style,\nQuiero cotizar lo siguiente:\n- Producto: ${
      product || 'Servicio general'
    }\n- Cantidad: ${quantity || 'No especificada'}\n- Detalles: ${
      details || 'Ninguno'
    }`
    window.open(
      `${whatsappBase}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-title"
    >
      <div className="max-h-[calc(100dvh-0.5rem)] w-full max-w-md space-y-3 overflow-y-auto rounded-t-3xl border border-cyan-800/40 bg-[#04293a] p-3 shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl sm:p-5">
        <div className="overflow-hidden rounded-2xl border border-cyan-700/40 bg-[#01161e] shadow-lg">
          <div className="flex items-center justify-between border-b border-cyan-800/30 px-3 py-2">
            <p className="text-xs font-bold text-cyan-100">
              Mira lo que podemos crear
            </p>
            <a
              href={instagramVideoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[10px] font-semibold text-cyan-300 underline underline-offset-2"
            >
              Ver en Instagram
            </a>
          </div>
          <iframe
            src={`${instagramEmbedUrl}?autoplay=1&muted=1`}
            title="Video de Sublyma Style en Instagram"
            className="aspect-[4/5] h-auto w-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="eager"
          />
        </div>
        <div className="flex items-center justify-between border-b border-cyan-800/30 pb-3">
          <h2
            id="quote-title"
            className="flex items-center gap-2 text-sm font-bold text-white"
          >
            <Calculator className="size-4 text-cyan-400" /> Cotización Express
            WhatsApp
          </h2>
          <button
            onClick={onClose}
            aria-label="Cerrar cotizador"
            className="rounded-full bg-[#01161e] p-2 text-slate-400 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="space-y-3">
          {[
            [
              '¿Qué producto necesitas?',
              product,
              setProduct,
              'Ej. Tazas corporativas, camisas DTF...',
            ],
            [
              'Cantidad aproximada',
              quantity,
              setQuantity,
              'Ej. 12, 50, 100...',
            ],
          ].map(([label, value, setter, placeholder]) => (
            <label
              key={label as string}
              className="block text-xs font-semibold text-slate-300"
            >
              {label as string}
              <input
                value={value as string}
                onChange={(event) =>
                  (setter as (value: string) => void)(event.target.value)
                }
                placeholder={placeholder as string}
                type={label === 'Cantidad aproximada' ? 'number' : 'text'}
                className="mt-1 w-full rounded-xl border border-cyan-800/40 bg-[#01161e] px-3 py-2.5 text-xs font-normal text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
              />
            </label>
          ))}
          <label className="block text-xs font-semibold text-slate-300">
            Detalles o requerimientos
            <textarea
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              rows={3}
              placeholder="Diseño listo, colores, fecha límite..."
              className="mt-1 w-full resize-none rounded-xl border border-cyan-800/40 bg-[#01161e] px-3 py-2.5 text-xs font-normal text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
          </label>
          <button
            onClick={sendQuote}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:brightness-110"
          >
            <MessageCircle className="size-4" /> Enviar Cotización por WhatsApp
          </button>
        </div>
      </div>
    </div>
  )
}

export function SublymaLanding() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [quote, setQuote] = useState<string | null>(null)
  const quoteUrl = `${whatsappBase}?text=${encodeURIComponent(
    'Hola Sublyma Style, quiero cotizar un trabajo personalizado'
  )}`

  function scrollToStudio() {
    document.getElementById('estudio-3d')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#01161e] text-slate-100">
      <div className="watermark" aria-hidden="true" />
      <div className="sun-rays" aria-hidden="true" />
      <div className="bubble bubble-one" aria-hidden="true" />
      <div className="bubble bubble-two" aria-hidden="true" />
      <div className="bubble bubble-three" aria-hidden="true" />
      <div className="bubble bubble-four" aria-hidden="true" />
      <div className="bubble bubble-five" aria-hidden="true" />
      <div className="bubble bubble-six" aria-hidden="true" />
      <div className="bubble bubble-seven" aria-hidden="true" />
      <div className="bubble bubble-eight" aria-hidden="true" />
      <div className="bubble bubble-nine" aria-hidden="true" />
      <div className="bubble bubble-ten" aria-hidden="true" />
      <div className="bubble bubble-eleven" aria-hidden="true" />
      <div className="bubble bubble-twelve" aria-hidden="true" />

      {/* Header flotante amplio */}
      <header className="sticky top-0 z-50 border-b border-cyan-800/30 bg-[#01161e]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <h1 className="bg-gradient-to-r from-cyan-100 via-cyan-400 to-pink-400 bg-clip-text text-base font-extrabold tracking-tight text-transparent sm:text-lg">
                Sublyma Style
              </h1>
              <p className="text-[11px] font-medium text-cyan-100/70">
                Sublimación &amp; DTF · Estudio 3D
              </p>
            </div>
          </div>

          {/* Navegación desktop */}
          <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-300 lg:flex">
            <a href="#taza-3d" className="transition hover:text-cyan-300">
              Taza 3D
            </a>
            <a href="#estudio-3d" className="transition hover:text-cyan-300">
              Estudio 360°
            </a>
            <a href="#calidad" className="transition hover:text-cyan-300">
              Calidad
            </a>
            <a href="#curso" className="transition hover:text-cyan-300">
              Curso
            </a>
            <a href="#resenas" className="transition hover:text-cyan-300">
              Reseñas
            </a>
            <a href="#faq" className="transition hover:text-cyan-300">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuote('')}
              className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-600 to-pink-500 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <Calculator className="size-3.5" /> Cotizar
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="rounded-full border border-cyan-800/40 bg-[#04293a] p-2.5 text-cyan-100 lg:hidden"
            >
              {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-cyan-800/40 bg-[#04293a]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
            <div className="mx-auto max-w-md space-y-2">
              <a
                onClick={() => setMenuOpen(false)}
                href="#taza-3d"
                className="flex items-center gap-2 rounded-lg p-2 text-sm font-semibold text-cyan-200 hover:bg-cyan-800/20"
              >
                <Flame className="size-4 text-orange-400" /> Taza Blanca 3D en Vivo
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#estudio-3d"
                className="flex items-center gap-2 rounded-lg p-2 text-sm font-semibold text-pink-200 hover:bg-cyan-800/20"
              >
                <Rotate3D className="size-4 text-cyan-400" /> Estudio 360° (Diseña tu pieza)
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#calidad"
                className="flex items-center gap-2 rounded-lg p-2 text-sm font-semibold text-slate-200 hover:bg-cyan-800/20"
              >
                <Layers className="size-4 text-purple-300" /> Explosión de Capas
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#perfiles"
                className="block rounded-lg p-2 text-sm font-semibold text-slate-200 hover:bg-cyan-800/20"
              >
                Soluciones a medida
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#curso"
                className="block rounded-lg p-2 text-sm font-semibold text-slate-200 hover:bg-cyan-800/20"
              >
                Curso de sublimación
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#fundadora"
                className="block rounded-lg p-2 text-sm font-semibold text-slate-200 hover:bg-cyan-800/20"
              >
                Fundadora
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#resenas"
                className="block rounded-lg p-2 text-sm font-semibold text-slate-200 hover:bg-cyan-800/20"
              >
                Reseñas verificadas
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#productos"
                className="flex items-center gap-2 rounded-lg p-2 text-sm font-semibold text-slate-200 hover:bg-cyan-800/20"
              >
                <ShoppingBag className="size-4 text-pink-400" /> Mis Productos
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#faq"
                className="block rounded-lg p-2 text-sm font-semibold text-slate-200 hover:bg-cyan-800/20"
              >
                Preguntas frecuentes
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#comunidad"
                className="block rounded-lg p-2 text-sm font-semibold text-slate-200 hover:bg-cyan-800/20"
              >
                Redes sociales
              </a>
              <div className="border-t border-cyan-800/30 pt-3 text-xs text-slate-400">
                Guacara, Carabobo, VE{' '}
                <span className="float-right font-bold text-cyan-400">
                  0412-2984248
                </span>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-4 py-8 sm:gap-16 sm:px-6 sm:py-12">
        {/* HERO EDITORIAL LUJOSO */}
        <section className="mx-auto max-w-4xl space-y-6 pt-2 text-center">
          <div className="relative mx-auto flex h-28 w-full items-center justify-center sm:h-44">
            <div
              className="logo-glow-primary absolute size-36 rounded-full bg-white/70 blur-3xl sm:size-60"
              aria-hidden="true"
            />
            <div
              className="logo-glow-secondary absolute size-24 rounded-full bg-white/45 blur-xl sm:size-44"
              aria-hidden="true"
            />
            <img
              src={heroLogoUrl}
              alt="SUBLYMA STYLE"
              className="relative z-10 h-auto w-full max-w-[300px] object-contain drop-shadow-[0_0_14px_rgba(255,255,255,0.95)] sm:max-w-[520px]"
            />
          </div>

          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300">
            <Sparkles className="size-3.5" />
            Haz que te recuerden
          </div>

          <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl">
            No vendas lo mismo que todos.{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-400 bg-clip-text text-transparent">
              Personaliza tu próxima idea.
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Te ayudamos a convertir una marca, un regalo o tu estilo en productos que la gente quiere conservar, compartir y volver a pedir.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={scrollToStudio}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-pink-500 px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-cyan-500/25 transition hover:brightness-110 sm:w-auto"
            >
              <Rotate3D className="size-5" />
              Diseñar en Estudio 3D (Gratis)
            </button>

            <a
              href={quoteUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-emerald-600/20 transition hover:brightness-110 sm:w-auto"
            >
              <MessageCircle className="size-5" />
              Cotización express WhatsApp
            </a>
          </div>
        </section>

        {/* EXPERIENCIA 1: TAZA BLANCA 3D SUBLIMÁNDOSE AL HACER SCROLL */}
        <ThermalMug3D onCustomizeClick={scrollToStudio} />

        {/* EXPERIENCIA 2: HERO SCROLLYTELLING 60 FPS (FRANELA TÉRMICA) */}
        <HeroScrollytelling onQuoteClick={scrollToStudio} />

        {/* EXPERIENCIA 3: ESTUDIO INTERACTIVO 360° (FRANELA + TAZA + WHATSAPP) */}
        <Configurator3D />

        {/* EXPERIENCIA 4: EXPLOSIÓN DE CAPAS 3D (CALIDAD) */}
        <QualityLayers />

        {/* ELIGE TU OBJETIVO (GRID EDITORIAL ESTILO ASTRAEA) */}
        <section id="perfiles" className="mx-auto w-full max-w-5xl scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-xl font-extrabold text-white sm:text-2xl">
              <Sparkles className="size-5 text-cyan-400" /> Elige tu objetivo
            </h3>
            <span className="text-xs font-semibold text-cyan-400">
              Te guiamos en 1 minuto
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {profiles.map(({ title, description, icon: Icon, color }) => (
              <button
                key={title}
                onClick={() => setQuote(title)}
                className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-3xl border border-cyan-800/35 bg-[#04293a]/70 p-6 text-left shadow-xl transition hover:-translate-y-1 hover:bg-[#04293a] ${
                  color === 'pink'
                    ? 'hover:border-pink-500/50'
                    : color === 'purple'
                    ? 'hover:border-purple-500/50'
                    : 'hover:border-cyan-400/50'
                }`}
              >
                <div className="space-y-3">
                  <div
                    className={`flex size-12 items-center justify-center rounded-2xl border ${
                      color === 'pink'
                        ? 'border-pink-500/40 bg-pink-500/20 text-pink-400'
                        : color === 'purple'
                        ? 'border-purple-500/40 bg-purple-500/20 text-purple-400'
                        : 'border-cyan-500/40 bg-cyan-500/20 text-cyan-400'
                    }`}
                  >
                    <Icon className="size-6" />
                  </div>
                  <h4 className="text-base font-bold text-white">{title}</h4>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-cyan-300">
                  Solicitar asesoría
                  <ChevronRight className="size-4 transition group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* FUNDADORA + CURSO EN GRID RESPONSIVE */}
        <div className="mx-auto grid w-full max-w-5xl gap-6 lg:grid-cols-[0.9fr_1.4fr]">
          <section
            id="fundadora"
            className="flex flex-col justify-between scroll-mt-24 rounded-3xl border border-pink-400/25 bg-gradient-to-br from-[#24183b]/90 via-[#102f38]/90 to-[#073344]/90 p-6 shadow-xl shadow-purple-950/20"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-pink-400/35 bg-pink-400/10">
                  <Sparkles className="size-6 text-pink-300" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-pink-300">
                    Detrás de Sublyma Style
                  </p>
                  <h3 className="text-xl font-extrabold text-white">Fundadora</h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                Sublyma Style es un negocio de sublimación, impresión DTF y regalos personalizados en Guacara y Valencia, Carabobo, dirigido por{' '}
                <strong className="font-bold text-white">María Fernanda</strong>.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs text-slate-300">
              Atención directa y personalizada en Guacara, Valencia, San Diego, Los Guayos y todo Carabobo.
            </div>
          </section>

          <section
            id="curso"
            className="course-card relative space-y-5 overflow-hidden rounded-3xl border border-orange-400/30 bg-gradient-to-br from-[#102f38]/95 via-[#073344]/95 to-[#24183b]/95 p-6 shadow-xl shadow-cyan-950/30"
          >
            <div
              className="absolute -right-10 -top-10 size-32 rounded-full bg-orange-500/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="grid items-center gap-6 sm:grid-cols-[180px_1fr]">
              <div className="relative mx-auto flex h-44 w-full items-end justify-center">
                <div
                  className="course-portrait-glow absolute bottom-4 left-1/2 size-36 -translate-x-1/2 rounded-full bg-white/75 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative z-10 size-40 overflow-hidden rounded-full border border-white/25 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.72),rgba(210,235,239,0.35)_55%,rgba(255,255,255,0.12)_100%)] shadow-[0_8px_30px_rgba(255,255,255,0.18)]">
                  <img
                    src={coursePortraitUrl}
                    alt="Mentora del curso de sublimación"
                    className="h-full w-full object-contain object-bottom"
                  />
                </div>
              </div>

              <div className="relative space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-300">
                  Formación para emprender
                </p>
                <h3 className="text-2xl font-extrabold leading-tight text-white">
                  Curso de sublimación para principiantes
                </h3>
                <p className="text-sm leading-relaxed text-slate-200">
                  Aprende desde cero a crear productos personalizados, cobrar por tu trabajo y comenzar con una ruta clara para emprender.
                </p>
              </div>
            </div>

            <div className="relative grid grid-cols-2 gap-2 text-xs text-slate-200 sm:grid-cols-3">
              <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2.5">
                Franelas y bolsas
              </span>
              <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2.5">
                Tazas y mousepads
              </span>
              <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2.5">
                Llaveros y acrílicos
              </span>
              <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2.5">
                MDF y rompecabezas
              </span>
              <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2.5">
                Cintas sublimables
              </span>
              <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2.5">
                Mentoría personalizada
              </span>
            </div>

            <div className="relative flex flex-wrap gap-2 text-[11px] font-semibold text-orange-100">
              <span className="rounded-full bg-orange-500/15 px-3 py-1.5">
                Guía paso a paso
              </span>
              <span className="rounded-full bg-orange-500/15 px-3 py-1.5">
                Certificado
              </span>
              <span className="rounded-full bg-orange-500/15 px-3 py-1.5">
                Lista de proveedores
              </span>
            </div>

            <a
              href={`${whatsappBase}?text=${encodeURIComponent(
                'Hola Sublyma Style, quiero información sobre el curso de sublimación para emprender'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="relative flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110"
            >
              <MessageCircle className="size-5" /> Quiero emprender: escríbeme por WhatsApp
            </a>
          </section>
        </div>

        {/* RESEÑAS VERIFICADAS */}
        <section id="resenas" className="mx-auto w-full max-w-5xl scroll-mt-24 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-xl font-extrabold text-white sm:text-2xl">
              <Star className="size-5 fill-amber-400 text-amber-400" /> Reseñas Verificadas
            </h3>
            <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
              <Star className="size-3.5 fill-amber-400" /> 5.0 (Google)
            </span>
          </div>
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
            {reviews.map(([name, text], idx) => (
              <article
                key={`${name}-${idx}`}
                className="min-w-[270px] max-w-[300px] rounded-2xl border border-cyan-800/30 bg-[#04293a]/90 p-4 shadow-md"
              >
                <div className="mb-2 flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs italic leading-relaxed text-slate-200">
                  &quot;{text}&quot;
                </p>
                <div className="mt-3 flex justify-between border-t border-cyan-800/20 pt-2 text-[10px] text-slate-400">
                  <span className="font-bold text-slate-300">{name}</span>
                  <span>Google Maps</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* MIS PRODUCTOS AMAZON */}
        <section id="productos" className="mx-auto w-full max-w-5xl scroll-mt-24 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-xl font-extrabold text-white sm:text-2xl">
              <ShoppingBag className="size-5 text-pink-400" /> Mis Productos
            </h3>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-pink-300">
              Recomendados
            </span>
          </div>
          <p className="max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
            Herramientas que usamos y recomendamos para crear con más calidad. Toca cualquier producto para verlo en Amazon. Algunos enlaces pueden generar una comisión sin costo adicional para ti.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {affiliateProducts.map(([name, description, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-cyan-800/30 bg-[#04293a]/75 p-4 shadow-lg transition hover:border-pink-400/50 hover:bg-[#073b4d]"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-pink-400/30 bg-pink-400/10 text-pink-300">
                  <ShoppingBag className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold leading-snug text-white">
                    {name}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {description}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-cyan-300">
                    Ver en Amazon <ExternalLink className="size-3" />
                  </span>
                </div>
                <ChevronRight className="size-4 shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-white" />
              </a>
            ))}
          </div>
        </section>

        {/* FAQ + COMUNIDAD */}
        <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[1.4fr_0.9fr]">
          <section id="faq" className="scroll-mt-24 space-y-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                Respuestas claras para tu proyecto
              </p>
              <h3 className="mt-1 text-2xl font-extrabold text-white">
                Preguntas frecuentes
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              {faqItems.map(({ question, answer }) => (
                <details
                  key={question}
                  className="group rounded-2xl border border-cyan-800/35 bg-[#04293a]/75 shadow-lg transition open:border-cyan-400/45 open:bg-[#073b4d]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-sm font-bold text-white marker:hidden [&::-webkit-details-marker]:hidden">
                    <span>{question}</span>
                    <ChevronDown className="size-4 shrink-0 text-cyan-300 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="border-t border-cyan-800/25 px-4 pb-4 pt-3 text-xs leading-relaxed text-slate-300">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section id="comunidad" className="scroll-mt-24 space-y-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-purple-300">
                Síguenos en vivo
              </p>
              <h3 className="mt-1 flex items-center gap-2 text-2xl font-extrabold text-white">
                <Music2 className="size-5 text-purple-400" /> Comunidad y Procesos
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              <a
                href="https://instagram.com/sublymastyle"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center rounded-2xl border border-rose-500/30 bg-gradient-to-tr from-amber-500/20 via-rose-500/20 to-purple-500/20 p-5 text-center transition hover:border-rose-400/60"
              >
                <Camera className="mb-1.5 size-8 text-rose-400" />
                <span className="text-sm font-bold text-white">Instagram</span>
                <span className="mt-0.5 text-xs text-slate-300">
                  @sublymastyle
                </span>
              </a>
              <a
                href="https://tiktok.com/@sublymastyle"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center rounded-2xl border border-cyan-800/30 bg-[#04293a]/80 p-5 text-center transition hover:border-cyan-400/60"
              >
                <Music2 className="mb-1.5 size-8 text-cyan-400" />
                <span className="text-sm font-bold text-white">TikTok</span>
                <span className="mt-0.5 text-xs text-slate-300">
                  @sublymastyle
                </span>
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer className="relative z-10 mx-auto mt-8 max-w-5xl space-y-4 border-t border-cyan-800/30 bg-gradient-to-b from-[#04293a]/40 to-transparent px-4 py-10 text-center">
        <div className="rounded-3xl border border-orange-300/25 bg-gradient-to-br from-orange-400/10 via-pink-500/10 to-cyan-400/10 px-6 py-8 shadow-[0_0_35px_rgba(249,115,22,0.08)]">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300">
            Tu próxima gran idea empieza aquí
          </p>
          <p className="mt-2 text-2xl font-black leading-tight text-white sm:text-3xl">
            No esperes a que te recuerden.
            <br />
            <span className="bg-gradient-to-r from-orange-300 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
              Haz algo imposible de olvidar.
            </span>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Convierte tu visión en algo que la gente quiera ver, usar y compartir.
          </p>
        </div>
        <div className="flex items-center justify-center gap-2 pt-2">
          <img
            src={logoUrl}
            alt="Sublyma Style"
            className="size-16 shrink-0 object-contain"
          />
          <span className="text-sm font-bold text-white">Sublyma Style</span>
        </div>
        <div className="pt-1 text-[11px] font-medium text-cyan-500/80">
          © 2026 Sublyma Style · Todos los derechos reservados
        </div>
      </footer>

      <a
        href={quoteUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Cotizar por WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full border-2 border-white/20 bg-emerald-500 text-white shadow-2xl shadow-emerald-500/50 transition hover:scale-105 hover:bg-emerald-600"
      >
        <MessageCircle className="size-7" />
      </a>
      {quote !== null && (
        <QuoteModal initialValue={quote} onClose={() => setQuote(null)} />
      )}
    </div>
  )
}

export function ArrowLink({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1">
      {children}
      <ArrowRight className="size-3" />
    </span>
  )
}

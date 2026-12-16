'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { ArrowDown, Flame, Rotate3D, Sparkles } from 'lucide-react'
import { assetPath } from '@/lib/assets'

interface ThermalMug3DProps {
  onQuoteClick?: (productLabel: string) => void
}

const MUG_DESIGNS = [
  {
    id: 'jack',
    label: 'Jack · Cielo',
    tag: 'Personalizada',
    src: '/showcase/mug-jack.png',
  },
  {
    id: 'avengers',
    label: 'Avengers Doomsday',
    tag: 'Full Color HD',
    src: '/showcase/mug-avengers.png',
  },
  {
    id: 'gta',
    label: 'GTA VI Vice City',
    tag: 'Cómic & Retrato',
    src: '/showcase/mug-gta.png',
  },
] as const

type DesignId = (typeof MUG_DESIGNS)[number]['id']

function paintWrapFromImage(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const w = canvas.width
  const h = canvas.height

  // Base blanca porcelana para márgenes superior/inferior y transición suave al asa
  ctx.fillStyle = '#f8fafc'
  ctx.fillRect(0, 0, w, h)

  const marginY = Math.round(h * 0.045)
  const marginX = Math.round(w * 0.025)
  const drawW = w - marginX * 2
  const drawH = h - marginY * 2

  ctx.drawImage(img, marginX, marginY, drawW, drawH)

  // Degradado sutil en los extremos laterales para fundir con la cerámica del asa
  const leftFade = ctx.createLinearGradient(marginX, 0, marginX + 42, 0)
  leftFade.addColorStop(0, '#f8fafc')
  leftFade.addColorStop(1, 'rgba(248, 250, 252, 0)')
  ctx.fillStyle = leftFade
  ctx.fillRect(marginX, marginY, 42, drawH)

  const rightFade = ctx.createLinearGradient(w - marginX - 42, 0, w - marginX, 0)
  rightFade.addColorStop(0, 'rgba(248, 250, 252, 0)')
  rightFade.addColorStop(1, '#f8fafc')
  ctx.fillStyle = rightFade
  ctx.fillRect(w - marginX - 42, marginY, 42, drawH)
}

function updateThermalAlphaCanvas(
  canvas: HTMLCanvasElement,
  progress: number
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const w = canvas.width
  const h = canvas.height

  // Blanco = velo de cerámica blanca opaco | Negro = transparente (revela diseño abajo)
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, h)

  if (progress <= 0.005) return

  const revealTop = h * (1 - Math.min(1, progress))
  const feather = Math.round(h * 0.09)

  const grad = ctx.createLinearGradient(0, revealTop - feather, 0, revealTop + feather)
  grad.addColorStop(0, '#ffffff')
  grad.addColorStop(1, '#000000')

  ctx.fillStyle = grad
  ctx.fillRect(0, Math.max(0, revealTop - feather), w, feather * 2)

  if (revealTop + feather < h) {
    ctx.fillStyle = '#000000'
    ctx.fillRect(0, revealTop + feather, w, h - (revealTop + feather))
  }
}

export function ThermalMug3D({ onQuoteClick }: ThermalMug3DProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const mountRef = useRef<HTMLDivElement | null>(null)
  const wrapCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const wrapTexRef = useRef<THREE.CanvasTexture | null>(null)
  const loadedImagesRef = useRef<Record<string, HTMLImageElement>>({})

  const [activeDesign, setActiveDesign] = useState<DesignId>('jack')
  const [progressUI, setProgressUI] = useState(0)

  // Precarga de tus 3 diseños reales
  useEffect(() => {
    MUG_DESIGNS.forEach((item) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.src = assetPath(item.src)
      img.onload = () => {
        loadedImagesRef.current[item.id] = img
        if (item.id === activeDesign && wrapCanvasRef.current && wrapTexRef.current) {
          paintWrapFromImage(wrapCanvasRef.current, img)
          wrapTexRef.current.needsUpdate = true
        }
      }
    })
  }, [])

  // Cambiar diseño en la taza al instante
  useEffect(() => {
    const img = loadedImagesRef.current[activeDesign]
    if (img && wrapCanvasRef.current && wrapTexRef.current) {
      paintWrapFromImage(wrapCanvasRef.current, img)
      wrapTexRef.current.needsUpdate = true
    }
  }, [activeDesign])

  useEffect(() => {
    const section = sectionRef.current
    const container = mountRef.current
    if (!section || !container) return

    let disposed = false
    let rafId = 0
    let isVisible = true
    let targetProgress = 0
    let currentProgress = -1
    let lastAlphaProgress = -1
    let lastReportedStep = -1

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      50
    )
    camera.position.set(0.15, 0.72, 5.45)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    container.appendChild(renderer.domElement)

    // Iluminación HDRI real de estudio fotográfico
    const pmrem = new THREE.PMREMGenerator(renderer)
    const roomEnv = new RoomEnvironment()
    const envTarget = pmrem.fromScene(roomEnv, 0.04)
    scene.environment = envTarget.texture
    scene.environmentIntensity = 0.9

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.2)
    keyLight.position.set(4, 5, 4)
    scene.add(keyLight)

    const cyanAccent = new THREE.DirectionalLight('#38bdf8', 0.55)
    cyanAccent.position.set(-4, 2, -2)
    scene.add(cyanAccent)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.enablePan = false
    controls.enableZoom = false // importante para no bloquear el scroll de la página
    controls.minPolarAngle = Math.PI * 0.25
    controls.maxPolarAngle = Math.PI * 0.65
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.9

    // Grupo Taza 11oz
    const mugGroup = new THREE.Group()
    mugGroup.rotation.y = -0.55
    scene.add(mugGroup)

    // 1. Porcelana blanca vitrificada realista
    const lathePoints = [
      new THREE.Vector2(0.0, -1.04),
      new THREE.Vector2(0.84, -1.04),
      new THREE.Vector2(0.95, -0.99),
      new THREE.Vector2(0.99, -0.89),
      new THREE.Vector2(0.99, 0.96),
      new THREE.Vector2(0.96, 1.04),
      new THREE.Vector2(0.9, 1.04),
      new THREE.Vector2(0.86, 0.96),
      new THREE.Vector2(0.86, -0.85),
      new THREE.Vector2(0.0, -0.85),
    ]
    const bodyGeo = new THREE.LatheGeometry(lathePoints, 72)
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: '#f8fafc',
      roughness: 0.1,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      ior: 1.52,
      reflectivity: 0.9,
      envMapIntensity: 1.25,
    })
    const bodyMesh = new THREE.Mesh(bodyGeo, porcelainMat)
    mugGroup.add(bodyMesh)

    // 2. Asa curva realista
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.94, 0.63, 0),
      new THREE.Vector3(1.36, 0.65, 0),
      new THREE.Vector3(1.5, 0.28, 0),
      new THREE.Vector3(1.48, -0.26, 0),
      new THREE.Vector3(1.31, -0.61, 0),
      new THREE.Vector3(0.94, -0.61, 0),
    ])
    const handleGeo = new THREE.TubeGeometry(handleCurve, 44, 0.102, 24, false)
    const handleMesh = new THREE.Mesh(handleGeo, porcelainMat)
    mugGroup.add(handleMesh)

    // 3. Arte panorámico sublimado (con reflejo real de porcelana encima)
    const wrapCanvas = document.createElement('canvas')
    wrapCanvas.width = 2048
    wrapCanvas.height = 1024
    wrapCanvasRef.current = wrapCanvas

    const ctx = wrapCanvas.getContext('2d')
    if (ctx) {
      ctx.fillStyle = '#f8fafc'
      ctx.fillRect(0, 0, wrapCanvas.width, wrapCanvas.height)
    }

    const existingImg = loadedImagesRef.current[activeDesign]
    if (existingImg) {
      paintWrapFromImage(wrapCanvas, existingImg)
    }

    const wrapTex = new THREE.CanvasTexture(wrapCanvas)
    wrapTex.colorSpace = THREE.SRGBColorSpace
    wrapTex.anisotropy = 8
    wrapTexRef.current = wrapTex

    const sleeveGeo = new THREE.CylinderGeometry(
      0.994,
      0.994,
      1.86,
      72,
      1,
      true,
      Math.PI * 0.67,
      Math.PI * 1.66
    )
    const sleeveMat = new THREE.MeshPhysicalMaterial({
      map: wrapTex,
      roughness: 0.11,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.52,
      envMapIntensity: 1.2,
    })
    const sleeveMesh = new THREE.Mesh(sleeveGeo, sleeveMat)
    sleeveMesh.position.y = 0.01
    mugGroup.add(sleeveMesh)

    // 4. Velo térmico blanco encima que se desvanece al hacer scroll
    const alphaCanvas = document.createElement('canvas')
    alphaCanvas.width = 64
    alphaCanvas.height = 256
    updateThermalAlphaCanvas(alphaCanvas, 0)

    const alphaTex = new THREE.CanvasTexture(alphaCanvas)
    const veilGeo = new THREE.CylinderGeometry(
      0.997,
      0.997,
      1.865,
      72,
      1,
      true,
      Math.PI * 0.67,
      Math.PI * 1.66
    )
    const veilMat = new THREE.MeshPhysicalMaterial({
      color: '#f8fafc',
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      alphaMap: alphaTex,
      depthWrite: false,
      envMapIntensity: 1.25,
    })
    const veilMesh = new THREE.Mesh(veilGeo, veilMat)
    veilMesh.position.y = 0.01
    mugGroup.add(veilMesh)

    // 5. Sutil aro térmico luminoso en el frente de calor (200 °C)
    const heatRingGeo = new THREE.CylinderGeometry(
      1.003,
      1.003,
      0.045,
      64,
      1,
      true,
      Math.PI * 0.67,
      Math.PI * 1.66
    )
    const heatRingMat = new THREE.MeshBasicMaterial({
      color: '#fb923c',
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const heatRing = new THREE.Mesh(heatRingGeo, heatRingMat)
    heatRing.visible = false
    mugGroup.add(heatRing)

    // 6. Sombra de estudio suave debajo de la taza
    const shadowCanvas = document.createElement('canvas')
    shadowCanvas.width = 256
    shadowCanvas.height = 256
    const sCtx = shadowCanvas.getContext('2d')
    if (sCtx) {
      const sGrad = sCtx.createRadialGradient(128, 128, 10, 128, 128, 120)
      sGrad.addColorStop(0, 'rgba(0, 0, 0, 0.58)')
      sGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)')
      sGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      sCtx.fillStyle = sGrad
      sCtx.fillRect(0, 0, 256, 256)
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas)
    const shadowGeo = new THREE.PlaneGeometry(3.2, 3.2)
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    })
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat)
    shadowMesh.rotation.x = -Math.PI / 2
    shadowMesh.position.y = -1.16
    scene.add(shadowMesh)

    const resizeObserver = new ResizeObserver(() => {
      if (!container || disposed) return
      const w = container.clientWidth
      const h = Math.max(1, container.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true
      },
      { threshold: 0.02 }
    )
    intersectionObserver.observe(section)

    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const scrollable = Math.max(1, rect.height - window.innerHeight)
      const raw = -rect.top / scrollable
      targetProgress = Math.min(1, Math.max(0, raw))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const animate = () => {
      if (disposed) return
      rafId = window.requestAnimationFrame(animate)
      if (!isVisible) return

      if (currentProgress < 0) currentProgress = targetProgress
      currentProgress += (targetProgress - currentProgress) * 0.1

      if (Math.abs(currentProgress - lastAlphaProgress) > 0.004) {
        lastAlphaProgress = currentProgress
        updateThermalAlphaCanvas(alphaCanvas, currentProgress)
        alphaTex.needsUpdate = true

        const showHeat = currentProgress > 0.03 && currentProgress < 0.96
        heatRing.visible = showHeat
        if (showHeat) {
          heatRing.position.y = -0.92 + currentProgress * 1.85
          heatRingMat.opacity = Math.sin(currentProgress * Math.PI) * 0.72
        }
      }

      controls.update()
      renderer.render(scene, camera)

      const step = Math.round(currentProgress * 100)
      if (Math.abs(step - lastReportedStep) >= 2) {
        lastReportedStep = step
        setProgressUI(step)
      }
    }

    rafId = window.requestAnimationFrame(animate)

    return () => {
      disposed = true
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      controls.dispose()

      roomEnv.dispose()
      envTarget.dispose()
      pmrem.dispose()

      bodyGeo.dispose()
      handleGeo.dispose()
      sleeveGeo.dispose()
      veilGeo.dispose()
      heatRingGeo.dispose()
      shadowGeo.dispose()

      porcelainMat.dispose()
      sleeveMat.dispose()
      veilMat.dispose()
      heatRingMat.dispose()
      shadowMat.dispose()

      wrapTex.dispose()
      alphaTex.dispose()
      shadowTex.dispose()
      renderer.dispose()

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  const currentInfo = MUG_DESIGNS.find((d) => d.id === activeDesign) ?? MUG_DESIGNS[0]

  return (
    <section
      ref={sectionRef}
      id="taza-3d"
      aria-label="Taza 3D fotorrealista con sublimación térmica"
      className="relative h-[175vh] w-full"
    >
      <div className="sticky top-16 mx-auto flex h-[calc(100dvh-4.5rem)] max-w-6xl flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#04161f]/95 via-[#011118]/95 to-[#061826]/95 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-8">
        {/* Encabezado editorial */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-200">
            <Flame className="size-3.5 text-orange-400" />
            <span>Taza 11 oz · Estudio Fotorrealista</span>
          </div>

          {/* Selector de tus 3 diseños reales */}
          <div className="flex flex-wrap items-center gap-1.5">
            {MUG_DESIGNS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveDesign(item.id)}
                className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition ${
                  activeDesign === item.id
                    ? 'border-cyan-400 bg-cyan-500/20 text-white shadow-[0_0_20px_rgba(34,211,238,0.25)]'
                    : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/30 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Escenario WebGL 3D */}
        <div className="relative my-3 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.14),rgba(1,16,23,0.98)_72%)]">
          <div
            ref={mountRef}
            className="h-full w-full cursor-grab active:cursor-grabbing"
          />

          <div className="pointer-events-none absolute left-3 top-3 rounded-xl border border-white/10 bg-[#01161e]/80 px-3 py-2 backdrop-blur-md sm:left-5 sm:top-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
              Diseño Real
            </p>
            <p className="text-xs font-bold text-white">{currentInfo.label}</p>
          </div>

          <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-[#01161e]/80 px-3 py-1.5 text-[10px] font-bold text-slate-200 backdrop-blur-md sm:right-5 sm:top-5">
            <Rotate3D className="size-3.5 text-cyan-400" />
            Arrastra para girar 360°
          </div>

          <div className="pointer-events-none absolute bottom-3 right-3 rounded-xl border border-white/10 bg-[#01161e]/80 px-3 py-2 text-right backdrop-blur-md sm:bottom-5 sm:right-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-orange-300">
              Sublimación 200 °C
            </p>
            <p className="text-xs font-bold text-white">{progressUI}% revelado</p>
          </div>
        </div>

        {/* Pie */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-2xl">
              Porcelana blanca transformada con tu arte en HD
            </h3>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              Cambia arriba entre Jack, Avengers o GTA VI y gira la taza 360° para ver el brillo vitrificado real.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-300/85">
              <ArrowDown className="size-3.5 animate-bounce" />
              Desliza para revelar
            </span>
            {onQuoteClick && (
              <button
                type="button"
                onClick={() => onQuoteClick(`Taza 11 oz diseño ${currentInfo.label}`)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-pink-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <Sparkles className="size-3.5" />
                Cotizar esta taza
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

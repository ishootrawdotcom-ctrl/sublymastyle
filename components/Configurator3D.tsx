'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import {
  Camera,
  Check,
  MessageCircle,
  Palette,
  Rotate3D,
  Shirt,
  Sparkles,
  Type,
  Upload,
  X,
} from 'lucide-react'
import { assetPath } from '@/lib/assets'

type ProductType = 'shirt' | 'mug'
type StylePreset = 'sublyma' | 'tropical' | 'corporate' | 'clean'

const GARMENT_COLORS = [
  { name: 'Blanco Sublimación', hex: '#f8fafc' },
  { name: 'Negro DTF', hex: '#111827' },
  { name: 'Cian Océano', hex: '#0891b2' },
  { name: 'Rosa Neón', hex: '#db2777' },
  { name: 'Azul Marino', hex: '#1e3a8a' },
]

const STYLE_PRESETS: { id: StylePreset; label: string }[] = [
  { id: 'sublyma', label: 'Sublyma HD' },
  { id: 'tropical', label: 'Neón Pop' },
  { id: 'corporate', label: 'Corporativo' },
  { id: 'clean', label: 'Solo Mi Arte' },
]

const WHATSAPP_URL = 'https://wa.me/584122984248'

function createShirtGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape()
  // Silueta suave centrada de franela
  shape.moveTo(-0.32, 0.86)
  shape.quadraticCurveTo(0, 0.68, 0.32, 0.86) // cuello
  shape.lineTo(0.72, 0.72) // hombro der
  shape.lineTo(1.06, 0.28) // manga der arriba
  shape.lineTo(0.84, 0.04) // manga der puño
  shape.lineTo(0.62, 0.24) // axila der
  shape.lineTo(0.58, -0.88) // costado der
  shape.quadraticCurveTo(0, -0.94, -0.58, -0.88) // ruedo inferior
  shape.lineTo(-0.62, 0.24) // axila izq
  shape.lineTo(-0.84, 0.04) // manga izq puño
  shape.lineTo(-1.06, 0.28) // manga izq arriba
  shape.lineTo(-0.72, 0.72) // hombro izq
  shape.closePath()

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 5,
    curveSegments: 16,
  })
  geo.center()
  return geo
}

function paintArtworkCanvas(
  canvas: HTMLCanvasElement,
  options: {
    product: ProductType
    preset: StylePreset
    customText: string
    garmentHex: string
    uploadedImage: HTMLImageElement | null
    brandLogo: HTMLImageElement | null
  }
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const w = canvas.width
  const h = canvas.height
  ctx.clearRect(0, 0, w, h)

  const isLightGarment = options.garmentHex === '#f8fafc'

  // Si es taza con preset distinto a "clean", pintamos el wrap completo de la taza
  if (options.product === 'mug' || options.preset !== 'clean') {
    if (options.preset === 'sublyma') {
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, '#0891b2')
      grad.addColorStop(0.5, '#6366f1')
      grad.addColorStop(1, '#ec4899')
      ctx.fillStyle = grad
      if (options.product === 'shirt') {
        ctx.beginPath()
        ctx.roundRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88, 36)
        ctx.fill()
      } else {
        ctx.fillRect(0, 0, w, h)
      }
    } else if (options.preset === 'tropical') {
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, '#f97316')
      grad.addColorStop(0.5, '#ec4899')
      grad.addColorStop(1, '#22d3ee')
      ctx.fillStyle = grad
      if (options.product === 'shirt') {
        ctx.beginPath()
        ctx.roundRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88, 36)
        ctx.fill()
      } else {
        ctx.fillRect(0, 0, w, h)
      }

      ctx.save()
      ctx.globalAlpha = 0.25
      ctx.fillStyle = '#fde047'
      ctx.beginPath()
      ctx.arc(w * 0.5, h * 0.42, h * 0.26, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    } else if (options.preset === 'corporate') {
      ctx.fillStyle = '#041c2c'
      if (options.product === 'shirt') {
        ctx.beginPath()
        ctx.roundRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88, 36)
        ctx.fill()
      } else {
        ctx.fillRect(0, 0, w, h)
      }
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.7)'
      ctx.lineWidth = 6
      ctx.strokeRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72)
    }
  }

  // Posición principal del arte (en taza se centra hacia la cara frontal)
  const centerX = options.product === 'mug' ? w * 0.72 : w * 0.5
  const centerY = h * 0.46

  // Imagen subida por el cliente o logo Sublyma por defecto
  const activeImg = options.uploadedImage || (options.preset !== 'clean' ? options.brandLogo : null)

  if (activeImg && activeImg.naturalWidth > 0) {
    const maxW = options.product === 'mug' ? w * 0.34 : w * 0.68
    const maxH = h * 0.52
    const ratio = activeImg.naturalWidth / Math.max(1, activeImg.naturalHeight)
    let drawW = maxW
    let drawH = drawW / ratio
    if (drawH > maxH) {
      drawH = maxH
      drawW = drawH * ratio
    }

    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,0.28)'
    ctx.shadowBlur = 18
    ctx.drawImage(
      activeImg,
      centerX - drawW / 2,
      centerY - drawH / 2 - (options.customText ? 26 : 0),
      drawW,
      drawH
    )
    ctx.restore()
  }

  // Texto personalizado del cliente
  const trimmed = options.customText.trim()
  if (trimmed) {
    ctx.save()
    const textY = activeImg ? centerY + h * 0.27 : centerY + 10
    ctx.font = `900 ${options.product === 'mug' ? 38 : 44}px system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    if (options.preset === 'clean' && isLightGarment) {
      ctx.fillStyle = '#0f172a'
    } else {
      ctx.fillStyle = '#ffffff'
      ctx.shadowColor = 'rgba(0,0,0,0.45)'
      ctx.shadowBlur = 12
    }
    ctx.fillText(trimmed.toUpperCase().slice(0, 22), centerX, textY)
    ctx.restore()
  }

  // En taza también ponemos un detalle bonito en la cara opuesta
  if (options.product === 'mug') {
    const backX = w * 0.28
    ctx.save()
    ctx.fillStyle = options.preset === 'clean' && isLightGarment ? '#0f172a' : '#ffffff'
    ctx.font = '800 26px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(trimmed ? trimmed.toUpperCase().slice(0, 18) : 'SUBLYMA STYLE', backX, h * 0.48)
    ctx.font = '600 16px system-ui, sans-serif'
    ctx.fillStyle = options.preset === 'clean' && isLightGarment ? '#0891b2' : '#67e8f9'
    ctx.fillText('DISEÑO PERSONALIZADO', backX, h * 0.56)
    ctx.restore()
  }
}

export function Configurator3D() {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const controlsRef = useRef<OrbitControls | null>(null)
  const shirtGroupRef = useRef<THREE.Group | null>(null)
  const mugGroupRef = useRef<THREE.Group | null>(null)
  const fabricMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null)
  const printCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const printTexRef = useRef<THREE.CanvasTexture | null>(null)
  const autoRotateRef = useRef(true)

  const [product, setProduct] = useState<ProductType>('shirt')
  const [garmentColor, setGarmentColor] = useState(GARMENT_COLORS[0].hex)
  const [preset, setPreset] = useState<StylePreset>('sublyma')
  const [customText, setCustomText] = useState('TU MARCA AQUÍ')
  const [autoRotate, setAutoRotate] = useState(true)
  const [uploadedName, setUploadedName] = useState<string | null>(null)
  const [uploadedImg, setUploadedImg] = useState<HTMLImageElement | null>(null)
  const [brandLogo, setBrandLogo] = useState<HTMLImageElement | null>(null)
  const [capturedToast, setCapturedToast] = useState(false)

  useEffect(() => {
    autoRotateRef.current = autoRotate
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate
    }
  }, [autoRotate])

  // Cargar logo de marca una sola vez
  useEffect(() => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = assetPath('/sublyma-style-logo.png')
    img.onload = () => setBrandLogo(img)
  }, [])

  // Inicializar escena Three.js una sola vez
  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let disposed = false
    let rafId = 0
    let isVisible = true

    const scene = new THREE.Scene()
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      50
    )
    camera.position.set(0, 0.35, 5.2)
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true, // necesario para capturar PNG para WhatsApp
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.enablePan = false
    controls.minDistance = 3.2
    controls.maxDistance = 7.4
    controls.minPolarAngle = Math.PI * 0.22
    controls.maxPolarAngle = Math.PI * 0.72
    controls.autoRotate = autoRotateRef.current
    controls.autoRotateSpeed = 1.4
    controlsRef.current = controls

    // Iluminación estudio
    scene.add(new THREE.AmbientLight('#e0f2fe', 0.95))

    const key = new THREE.DirectionalLight('#ffffff', 2.2)
    key.position.set(3.5, 4.5, 4.5)
    scene.add(key)

    const cyanRim = new THREE.DirectionalLight('#22d3ee', 1.45)
    cyanRim.position.set(-4, 2, -3)
    scene.add(cyanRim)

    const pinkRim = new THREE.DirectionalLight('#f472b6', 1.1)
    pinkRim.position.set(3.5, -2, -3.5)
    scene.add(pinkRim)

    // Material base compartido (tela / cerámica)
    const fabricMat = new THREE.MeshPhysicalMaterial({
      color: '#f8fafc',
      roughness: 0.48,
      metalness: 0.02,
      sheen: 0.45,
      sheenColor: new THREE.Color('#bae6fd'),
      clearcoat: 0.15,
    })
    fabricMatRef.current = fabricMat

    // Canvas Texture compartida para el estampado en vivo
    const artCanvas = document.createElement('canvas')
    artCanvas.width = 1024
    artCanvas.height = 512
    printCanvasRef.current = artCanvas

    const printTex = new THREE.CanvasTexture(artCanvas)
    printTex.colorSpace = THREE.SRGBColorSpace
    printTex.anisotropy = 4
    printTexRef.current = printTex

    const artMat = new THREE.MeshPhysicalMaterial({
      map: printTex,
      transparent: true,
      roughness: 0.35,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    })

    // --- GRUPO FRANELA 3D ---
    const shirtGroup = new THREE.Group()
    const shirtGeo = createShirtGeometry()
    const shirtMesh = new THREE.Mesh(shirtGeo, fabricMat)
    shirtMesh.scale.set(1.22, 1.22, 1.22)
    shirtGroup.add(shirtMesh)

    const chestGeo = new THREE.PlaneGeometry(0.92, 1.04)
    const chestMesh = new THREE.Mesh(chestGeo, artMat)
    chestMesh.position.set(0, -0.02, 0.228)
    shirtGroup.add(chestMesh)
    scene.add(shirtGroup)
    shirtGroupRef.current = shirtGroup

    // --- GRUPO TAZA 3D ---
    const mugGroup = new THREE.Group()
    const lathePoints = [
      new THREE.Vector2(0.0, -0.96),
      new THREE.Vector2(0.82, -0.96),
      new THREE.Vector2(0.9, -0.92),
      new THREE.Vector2(0.94, -0.82),
      new THREE.Vector2(0.94, 0.92),
      new THREE.Vector2(0.91, 0.99),
      new THREE.Vector2(0.86, 0.99),
      new THREE.Vector2(0.82, 0.92),
      new THREE.Vector2(0.82, -0.78),
      new THREE.Vector2(0.0, -0.78),
    ]
    const mugBodyGeo = new THREE.LatheGeometry(lathePoints, 56)
    const mugBodyMesh = new THREE.Mesh(mugBodyGeo, fabricMat)
    mugGroup.add(mugBodyMesh)

    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.88, 0.6, 0),
      new THREE.Vector3(1.3, 0.62, 0),
      new THREE.Vector3(1.44, 0.28, 0),
      new THREE.Vector3(1.42, -0.24, 0),
      new THREE.Vector3(1.25, -0.58, 0),
      new THREE.Vector3(0.88, -0.58, 0),
    ])
    const handleGeo = new THREE.TubeGeometry(handleCurve, 36, 0.1, 18, false)
    const handleMesh = new THREE.Mesh(handleGeo, fabricMat)
    mugGroup.add(handleMesh)

    const mugSleeveGeo = new THREE.CylinderGeometry(
      0.948,
      0.948,
      1.74,
      56,
      1,
      true,
      Math.PI * 0.65,
      Math.PI * 1.7
    )
    const mugSleeveMesh = new THREE.Mesh(mugSleeveGeo, artMat)
    mugSleeveMesh.position.y = 0.02
    mugGroup.add(mugSleeveMesh)

    mugGroup.visible = false
    mugGroup.rotation.y = -0.35
    scene.add(mugGroup)
    mugGroupRef.current = mugGroup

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
    intersectionObserver.observe(container)

    const animate = () => {
      if (disposed) return
      rafId = window.requestAnimationFrame(animate)
      if (!isVisible) return
      controls.update()
      renderer.render(scene, camera)
    }
    rafId = window.requestAnimationFrame(animate)

    return () => {
      disposed = true
      window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      controls.dispose()

      shirtGeo.dispose()
      chestGeo.dispose()
      mugBodyGeo.dispose()
      handleGeo.dispose()
      mugSleeveGeo.dispose()
      fabricMat.dispose()
      artMat.dispose()
      printTex.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  // Actualizar materiales y textura sin reiniciar la escena 3D
  useEffect(() => {
    const shirtGroup = shirtGroupRef.current
    const mugGroup = mugGroupRef.current
    const fabricMat = fabricMatRef.current
    const artCanvas = printCanvasRef.current
    const printTex = printTexRef.current

    if (!shirtGroup || !mugGroup || !fabricMat || !artCanvas || !printTex) return

    shirtGroup.visible = product === 'shirt'
    mugGroup.visible = product === 'mug'

    fabricMat.color.set(garmentColor)
    if (product === 'mug') {
      fabricMat.roughness = 0.14
      fabricMat.clearcoat = 1.0
      fabricMat.sheen = 0
    } else {
      fabricMat.roughness = 0.62
      fabricMat.clearcoat = 0.05
      fabricMat.sheen = 0.45
    }
    fabricMat.needsUpdate = true

    paintArtworkCanvas(artCanvas, {
      product,
      preset,
      customText,
      garmentHex: garmentColor,
      uploadedImage: uploadedImg,
      brandLogo,
    })
    printTex.needsUpdate = true
  }, [product, garmentColor, preset, customText, uploadedImg, brandLogo])

  function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result
      if (typeof result !== 'string') return
      const img = new Image()
      img.onload = () => {
        setUploadedImg(img)
        setUploadedName(file.name)
      }
      img.src = result
    }
    reader.readAsDataURL(file)
  }

  function clearUploadedImage() {
    setUploadedImg(null)
    setUploadedName(null)
  }

  function capturePreview(): string | null {
    const renderer = rendererRef.current
    const scene = sceneRef.current
    const camera = cameraRef.current
    if (!renderer || !scene || !camera) return null
    renderer.render(scene, camera)
    return renderer.domElement.toDataURL('image/png')
  }

  function handleDownloadPng() {
    const dataUrl = capturePreview()
    if (!dataUrl) return
    const link = document.createElement('a')
    link.href = dataUrl
    link.download = `sublyma-diseno-${product}.png`
    link.click()
    setCapturedToast(true)
    window.setTimeout(() => setCapturedToast(false), 3000)
  }

  function handleSendWhatsApp() {
    handleDownloadPng()
    const colorName =
      GARMENT_COLORS.find((c) => c.hex === garmentColor)?.name ?? garmentColor
    const presetName =
      STYLE_PRESETS.find((p) => p.id === preset)?.label ?? preset
    const productName = product === 'shirt' ? 'Franela Personalizada' : 'Taza Cerámica 11 oz'

    const message = [
      'Hola Sublyma Style, acabo de diseñar mi producto en el Estudio 3D:',
      `- Producto: ${productName}`,
      `- Color base: ${colorName}`,
      `- Estilo: ${presetName}`,
      `- Texto: ${customText.trim() || 'Sin texto'}`,
      `- Imagen propia: ${uploadedName ? `Sí (${uploadedName})` : 'No'}`,
      '(Ya descargué la captura 3D para enviártela por aquí)',
    ].join('\n')

    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <section
      id="estudio-3d"
      className="mx-auto w-full max-w-5xl scroll-mt-24 rounded-3xl border border-cyan-400/25 bg-gradient-to-b from-[#041f2b]/95 via-[#01161e]/95 to-[#061826]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.7)] sm:p-8"
    >
      {/* Cabecera */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-pink-300">
            <Rotate3D className="size-3.5 text-cyan-400" />
            Estudio Sublyma 360° en Vivo
          </p>
          <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Diseña tu pieza{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-300 bg-clip-text text-transparent">
              en 3D antes de pedir
            </span>
          </h3>
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            Gira el modelo con tu dedo, cambia colores, escribe tu marca o sube tu propio logo y envíanos tu diseño directo a WhatsApp.
          </p>
        </div>

        {/* Selector Franela / Taza */}
        <div className="inline-flex rounded-2xl border border-white/15 bg-[#01161e] p-1">
          <button
            type="button"
            onClick={() => setProduct('shirt')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              product === 'shirt'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Shirt className="size-3.5" />
            Franela 3D
          </button>
          <button
            type="button"
            onClick={() => setProduct('mug')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              product === 'mug'
                ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="size-3.5" />
            Taza 3D
          </button>
        </div>
      </div>

      {/* Cuerpo del configurador */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Visor 3D */}
        <div className="relative flex h-[370px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[radial-gradient(circle_at_50%_40%,rgba(14,116,144,0.22),rgba(1,22,30,0.96)_72%)] sm:h-[450px]">
          <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

          {/* Barra flotante superior */}
          <div className="pointer-events-none absolute left-3 right-3 top-3 flex items-center justify-between">
            <span className="rounded-full border border-white/15 bg-[#01161e]/80 px-3 py-1 text-[10px] font-bold text-cyan-200 backdrop-blur-md">
              Arrastra para girar 360°
            </span>

            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#01161e]/85 px-3 py-1 text-[10px] font-bold text-slate-200 backdrop-blur-md transition hover:border-cyan-400"
            >
              <Rotate3D className="size-3 text-cyan-400" />
              {autoRotate ? 'Giro: ON' : 'Giro: OFF'}
            </button>
          </div>

          {capturedToast && (
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/90 px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xl">
              <Check className="size-3.5" />
              Captura 3D descargada
            </div>
          )}
        </div>

        {/* Panel de controles */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#01161e]/85 p-4 sm:p-5">
          <div className="space-y-4">
            {/* Color base */}
            <div className="space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                <Palette className="size-3.5 text-cyan-400" />
                1. Color base del producto
              </p>
              <div className="flex flex-wrap gap-2.5">
                {GARMENT_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setGarmentColor(c.hex)}
                    title={c.name}
                    aria-label={c.name}
                    className={`relative size-8 rounded-full border-2 transition ${
                      garmentColor === c.hex
                        ? 'scale-110 border-cyan-400 ring-2 ring-cyan-400/40'
                        : 'border-white/25 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Estilo de diseño */}
            <div className="space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                <Sparkles className="size-3.5 text-pink-400" />
                2. Estilo de estampado
              </p>
              <div className="grid grid-cols-2 gap-2">
                {STYLE_PRESETS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreset(item.id)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      preset === item.id
                        ? 'border-cyan-400 bg-cyan-500/20 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Texto personalizado */}
            <label className="block space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                <Type className="size-3.5 text-orange-300" />
                3. Tu nombre, frase o marca
              </span>
              <input
                type="text"
                maxLength={22}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Ej. TEAM BRIDE, MI MARCA..."
                className="w-full rounded-xl border border-cyan-800/40 bg-[#041f2b] px-3 py-2.5 text-xs text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
              />
            </label>

            {/* Subir logo o foto */}
            <div className="space-y-1.5">
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-200">
                <Upload className="size-3.5 text-emerald-400" />
                4. Sube tu propio logo o foto
              </span>

              <div className="flex items-center gap-2">
                <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-cyan-400/40 bg-cyan-500/10 px-3 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/20">
                  <Upload className="size-3.5" />
                  <span className="truncate">
                    {uploadedName ? uploadedName : 'Elegir imagen (PNG / JPG)'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {uploadedName && (
                  <button
                    type="button"
                    onClick={clearUploadedImage}
                    aria-label="Quitar imagen subida"
                    className="rounded-xl border border-white/15 bg-white/5 p-2.5 text-slate-300 hover:text-white"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Botones finales */}
          <div className="space-y-2.5 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3 text-xs font-extrabold text-white shadow-lg shadow-emerald-600/25 transition hover:brightness-110"
            >
              <MessageCircle className="size-4" />
              Enviar mi diseño a WhatsApp
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
            >
              <Camera className="size-3.5 text-cyan-300" />
              Descargar captura 3D (PNG)
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

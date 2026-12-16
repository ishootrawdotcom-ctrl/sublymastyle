'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ArrowDown, Flame, Rotate3D, Sparkles } from 'lucide-react'
import { assetPath } from '@/lib/assets'

interface ThermalMug3DProps {
  onCustomizeClick?: () => void
}

function createSublimationTexture(onLoadLogo?: () => void): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')!

  const paintBase = (logoImg?: HTMLImageElement) => {
    // Fondo vibrante estilo sublimación Sublyma
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    grad.addColorStop(0, '#041c2c')
    grad.addColorStop(0.28, '#0891b2')
    grad.addColorStop(0.55, '#6366f1')
    grad.addColorStop(0.8, '#ec4899')
    grad.addColorStop(1, '#f97316')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Ondas fluidas abstractas de estudio
    ctx.save()
    ctx.globalAlpha = 0.28
    for (let i = 0; i < 6; i++) {
      ctx.beginPath()
      ctx.arc(
        140 + i * 165,
        120 + (i % 2) * 240,
        135 + (i % 3) * 35,
        0,
        Math.PI * 2
      )
      ctx.fillStyle = i % 2 === 0 ? '#22d3ee' : '#fde047'
      ctx.fill()
    }
    ctx.restore()

    // Patrón sutil de micro-puntos geométricos
    ctx.save()
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)'
    for (let x = 40; x < canvas.width; x += 48) {
      for (let y = 36; y < canvas.height; y += 48) {
        ctx.beginPath()
        ctx.arc(x, y, 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.restore()

    // Franjas superior e inferior de acabado limpio
    ctx.fillStyle = 'rgba(1, 22, 30, 0.38)'
    ctx.fillRect(0, 0, canvas.width, 34)
    ctx.fillRect(0, canvas.height - 34, canvas.width, 34)

    ctx.fillStyle = 'rgba(255,255,255,0.85)'
    ctx.font = '700 15px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(
      'SUBLYMA STYLE · EDICIÓN TÉRMICA 200°C · GUACARA & VALENCIA',
      canvas.width / 2,
      23
    )

    // Centro frente a la cámara (alrededor de 72% del ancho por orientación del cilindro)
    const centerX = canvas.width * 0.72
    const centerY = canvas.height * 0.5

    // Halo brillante detrás del logo
    const badgeGrad = ctx.createRadialGradient(
      centerX,
      centerY,
      20,
      centerX,
      centerY,
      195
    )
    badgeGrad.addColorStop(0, 'rgba(255,255,255,0.92)')
    badgeGrad.addColorStop(0.55, 'rgba(255,255,255,0.22)')
    badgeGrad.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = badgeGrad
    ctx.beginPath()
    ctx.arc(centerX, centerY, 195, 0, Math.PI * 2)
    ctx.fill()

    if (logoImg) {
      const maxW = 310
      const ratio = logoImg.naturalWidth / Math.max(1, logoImg.naturalHeight)
      const drawW = maxW
      const drawH = drawW / ratio
      ctx.drawImage(
        logoImg,
        centerX - drawW / 2,
        centerY - drawH / 2 - 10,
        drawW,
        drawH
      )
    } else {
      ctx.fillStyle = '#01161e'
      ctx.font = '900 44px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('SUBLYMA', centerX, centerY - 6)
      ctx.fillStyle = '#ec4899'
      ctx.font = '800 26px system-ui, sans-serif'
      ctx.fillText('STYLE', centerX, centerY + 30)
    }

    // Lado opuesto de la taza (28% del ancho)
    const altX = canvas.width * 0.28
    ctx.save()
    ctx.fillStyle = 'rgba(1, 22, 30, 0.58)'
    ctx.beginPath()
    ctx.roundRect(altX - 145, centerY - 68, 290, 136, 22)
    ctx.fill()
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.7)'
    ctx.lineWidth = 3
    ctx.stroke()

    ctx.fillStyle = '#ffffff'
    ctx.font = '800 28px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('HAZ QUE TE', altX, centerY - 12)
    ctx.fillStyle = '#67e8f9'
    ctx.font = '900 34px system-ui, sans-serif'
    ctx.fillText('RECUERDEN', altX, centerY + 30)
    ctx.restore()
  }

  paintBase()

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true

  const logo = new Image()
  logo.crossOrigin = 'anonymous'
  logo.src = assetPath('/sublyma-style-logo.png')
  logo.onload = () => {
    paintBase(logo)
    texture.needsUpdate = true
    onLoadLogo?.()
  }

  return texture
}

export function ThermalMug3D({ onCustomizeClick }: ThermalMug3DProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const mountRef = useRef<HTMLDivElement | null>(null)
  const [progressUI, setProgressUI] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const container = mountRef.current
    if (!section || !container) return

    let disposed = false
    let rafId = 0
    let isVisible = true
    let targetProgress = 0
    let currentProgress = 0
    let lastReportedStep = -1

    // Escena y cámara
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      50
    )
    camera.position.set(0, 0.6, 5.8)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    // Iluminación de estudio de lujo
    const ambient = new THREE.AmbientLight('#dbeafe', 0.9)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.2)
    keyLight.position.set(3.5, 4.5, 4.2)
    scene.add(keyLight)

    const cyanRim = new THREE.DirectionalLight('#22d3ee', 1.6)
    cyanRim.position.set(-4, 2, -2.5)
    scene.add(cyanRim)

    const pinkRim = new THREE.DirectionalLight('#f472b6', 1.2)
    pinkRim.position.set(3.5, -1.5, -3)
    scene.add(pinkRim)

    // Grupo principal de la taza 3D
    const mugGroup = new THREE.Group()
    scene.add(mugGroup)

    // 1. Cuerpo cerámico realista con grosor de pared y borde redondeado
    const lathePoints = [
      new THREE.Vector2(0.0, -1.02),
      new THREE.Vector2(0.86, -1.02),
      new THREE.Vector2(0.95, -0.98),
      new THREE.Vector2(0.99, -0.88),
      new THREE.Vector2(0.99, 0.96),
      new THREE.Vector2(0.96, 1.03),
      new THREE.Vector2(0.91, 1.03),
      new THREE.Vector2(0.87, 0.96),
      new THREE.Vector2(0.87, -0.84),
      new THREE.Vector2(0.0, -0.84),
    ]
    const bodyGeo = new THREE.LatheGeometry(lathePoints, 64)
    const ceramicMat = new THREE.MeshPhysicalMaterial({
      color: '#f8fafc',
      roughness: 0.14,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    })
    const bodyMesh = new THREE.Mesh(bodyGeo, ceramicMat)
    mugGroup.add(bodyMesh)

    // 2. Asa ergonómica curva en +X
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.93, 0.64, 0),
      new THREE.Vector3(1.36, 0.66, 0),
      new THREE.Vector3(1.52, 0.3, 0),
      new THREE.Vector3(1.5, -0.25, 0),
      new THREE.Vector3(1.32, -0.62, 0),
      new THREE.Vector3(0.93, -0.62, 0),
    ])
    const handleGeo = new THREE.TubeGeometry(handleCurve, 40, 0.105, 20, false)
    const handleMesh = new THREE.Mesh(handleGeo, ceramicMat)
    mugGroup.add(handleMesh)

    // 3. Funda exterior sublimable (cubre ~306°, dejando espacio limpio en el asa)
    const designTexture = createSublimationTexture()
    const sleeveGeo = new THREE.CylinderGeometry(
      0.998,
      0.998,
      1.84,
      64,
      1,
      true,
      Math.PI * 0.65,
      Math.PI * 1.7
    )

    const thermalUniforms = {
      uDesignMap: { value: designTexture },
      uProgress: { value: 0 },
      uTime: { value: 0 },
    }

    const sleeveMat = new THREE.ShaderMaterial({
      uniforms: thermalUniforms,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalDir;
        varying vec3 vViewDir;

        void main() {
          vUv = uv;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormalDir = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uDesignMap;
        uniform float uProgress;
        uniform float uTime;

        varying vec2 vUv;
        varying vec3 vNormalDir;
        varying vec3 vViewDir;

        void main() {
          vec3 ceramicWhite = vec3(0.965, 0.975, 0.99);
          vec3 designColor = texture2D(uDesignMap, vUv).rgb;

          // Onda orgánica térmica al hacer scroll
          float wave = sin(vUv.x * 18.0 + uTime * 3.0) * 0.018;
          float edge = uProgress * 1.12 - 0.06 + wave;
          float reveal = 1.0 - smoothstep(edge - 0.05, edge + 0.02, vUv.y);

          // Banda incandescente justo en la línea de sublimación (200 °C)
          float heatBand = exp(-pow((vUv.y - edge) * 20.0, 2.0));
          float activeHeat = smoothstep(0.02, 0.12, uProgress) * (1.0 - smoothstep(0.88, 0.99, uProgress));
          vec3 heatGlow = mix(vec3(0.98, 0.45, 0.12), vec3(0.95, 0.25, 0.65), 0.5 + 0.5 * sin(vUv.x * 12.0));

          vec3 baseAlbedo = mix(ceramicWhite, designColor, reveal);
          baseAlbedo += heatGlow * heatBand * activeHeat * 0.95;

          // Iluminación de estudio + brillo cerámico
          vec3 N = normalize(vNormalDir);
          vec3 V = normalize(vViewDir);
          vec3 L1 = normalize(vec3(0.6, 0.8, 0.9));
          vec3 L2 = normalize(vec3(-0.8, 0.3, -0.5));

          float diff1 = max(dot(N, L1), 0.0);
          float diff2 = max(dot(N, L2), 0.0);

          vec3 H1 = normalize(L1 + V);
          float spec = pow(max(dot(N, H1), 0.0), 68.0);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

          vec3 lit = baseAlbedo * (0.48 + diff1 * 0.68)
                   + vec3(0.14, 0.82, 0.93) * diff2 * 0.22
                   + vec3(1.0) * spec * 0.55
                   + vec3(0.35, 0.85, 0.98) * fresnel * 0.28;

          gl_FragColor = vec4(lit, 1.0);
        }
      `,
    })

    const sleeveMesh = new THREE.Mesh(sleeveGeo, sleeveMat)
    sleeveMesh.position.y = 0.02
    mugGroup.add(sleeveMesh)

    // 4. Partículas térmicas flotando alrededor (60 FPS, súper liviano)
    const particleCount = 70
    const particlePositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 1.45 + Math.random() * 0.95
      particlePositions[i * 3] = Math.cos(angle) * radius
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 2.8
      particlePositions[i * 3 + 2] = Math.sin(angle) * radius
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    )
    const particleMat = new THREE.PointsMaterial({
      color: '#67e8f9',
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      if (!container || disposed) return
      const w = container.clientWidth
      const h = Math.max(1, container.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(container)

    // Pausar si sale de pantalla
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

    const clock = new THREE.Clock()

    const animate = () => {
      if (disposed) return
      rafId = window.requestAnimationFrame(animate)
      if (!isVisible) return

      const elapsed = clock.getElapsedTime()
      currentProgress += (targetProgress - currentProgress) * 0.1

      thermalUniforms.uProgress.value = currentProgress
      thermalUniforms.uTime.value = elapsed

      // Coreografía 3D de cámara y giro de la taza según el scroll
      mugGroup.rotation.y = -0.35 + currentProgress * Math.PI * 1.85 + Math.sin(elapsed * 0.6) * 0.08
      mugGroup.rotation.x = 0.14 - currentProgress * 0.08
      mugGroup.position.y = Math.sin(elapsed * 1.4) * 0.05

      camera.position.z = 5.9 - currentProgress * 0.85
      camera.lookAt(0, 0, 0)

      particles.rotation.y = elapsed * 0.18
      particleMat.opacity = 0.25 + currentProgress * 0.55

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

      bodyGeo.dispose()
      handleGeo.dispose()
      sleeveGeo.dispose()
      particleGeo.dispose()
      ceramicMat.dispose()
      sleeveMat.dispose()
      particleMat.dispose()
      designTexture.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  const phaseLabel =
    progressUI < 20
      ? 'Cerámica blanca 11 oz lista'
      : progressUI < 85
      ? 'Sublimando a 200 °C en vivo...'
      : 'Acabado brillante HD completado'

  return (
    <section
      ref={sectionRef}
      id="taza-3d"
      aria-label="Taza blanca 3D sublimándose al hacer scroll"
      className="relative h-[185vh] w-full"
    >
      <div className="sticky top-16 mx-auto flex h-[calc(100dvh-4.5rem)] max-w-5xl flex-col justify-between overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-b from-[#041d28]/95 via-[#01161e]/95 to-[#061826]/95 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-8">
        {/* Barra superior de estado térmico */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-200">
            <Flame className="size-3.5 text-orange-400" />
            <span>Sublimación 3D en Tiempo Real</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-200">
            <span className="text-[11px] font-semibold text-slate-400">
              Progreso térmico:
            </span>
            <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-cyan-300">
              {progressUI}%
            </span>
          </div>
        </div>

        {/* Canvas WebGL 3D */}
        <div className="relative my-2 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.16),rgba(1,22,30,0.96)_72%)]">
          <div ref={mountRef} className="h-full w-full" />

          {/* Etiquetas flotantes estilo Astraea */}
          <div className="pointer-events-none absolute left-3 top-3 rounded-xl border border-white/15 bg-[#01161e]/75 px-3 py-2 backdrop-blur-md sm:left-5 sm:top-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
              Material
            </p>
            <p className="text-xs font-bold text-white">Cerámica AAA 11 oz</p>
          </div>

          <div className="pointer-events-none absolute bottom-3 right-3 rounded-xl border border-pink-400/25 bg-[#01161e]/75 px-3 py-2 text-right backdrop-blur-md sm:bottom-5 sm:right-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-pink-300">
              Resistencia
            </p>
            <p className="text-xs font-bold text-white">
              Microondas y lavavajillas
            </p>
          </div>
        </div>

        {/* Pie editorial */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              {phaseLabel}
            </h3>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              Mira cómo una taza blanca cobra vida y se fusiona con colores vibrantes sin relieve al tacto.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-300/85">
              <ArrowDown className="size-3.5 animate-bounce" />
              Sigue bajando
            </span>
            {onCustomizeClick && (
              <button
                type="button"
                onClick={onCustomizeClick}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-pink-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              >
                <Rotate3D className="size-3.5" />
                Probar Estudio 360°
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

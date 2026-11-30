import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const mix = (a, b, amount) => a + (b - a) * amount

function getSamples(canvas, count, scaleX, scaleY, minimumBrightness = 24) {
  const context = canvas.getContext('2d', { willReadFrequently: true })
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data
  const candidates = []
  const stride = Math.max(2, Math.floor(Math.sqrt((canvas.width * canvas.height) / (count * 1.7))))

  for (let y = 0; y < canvas.height; y += stride) {
    for (let x = 0; x < canvas.width; x += stride) {
      const index = (y * canvas.width + x) * 4
      const r = pixels[index]
      const g = pixels[index + 1]
      const b = pixels[index + 2]
      const brightness = r * 0.2126 + g * 0.7152 + b * 0.0722
      if (pixels[index + 3] > 12 && brightness > minimumBrightness) {
        candidates.push({
          x: (x / canvas.width - 0.5) * scaleX,
          y: (0.5 - y / canvas.height) * scaleY,
          z: (Math.random() - 0.5) * 0.18,
          r: r / 255,
          g: g / 255,
          b: b / 255,
        })
      }
    }
  }

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 1) {
    const sample = candidates[i % Math.max(candidates.length, 1)] || { x: 0, y: 0, z: 0, r: 0.8, g: 0.9, b: 1 }
    const index = i * 3
    positions[index] = sample.x
    positions[index + 1] = sample.y
    positions[index + 2] = sample.z
    colors[index] = sample.r
    colors[index + 1] = sample.g
    colors[index + 2] = sample.b
  }
  return { positions, colors }
}

function buildTargets(count) {
  const nameCanvas = document.createElement('canvas')
  nameCanvas.width = 1900
  nameCanvas.height = 500
  const nameContext = nameCanvas.getContext('2d')
  nameContext.fillStyle = '#000'
  nameContext.fillRect(0, 0, nameCanvas.width, nameCanvas.height)
  nameContext.fillStyle = '#fff'
  nameContext.font = '800 198px "Nunito Sans", "Manrope", Arial, sans-serif'
  nameContext.letterSpacing = '-8px'
  nameContext.textAlign = 'center'
  nameContext.textBaseline = 'middle'
  nameContext.fillText('HARRY JEES', 950, 260)
  const name = getSamples(nameCanvas, count, 9.1, 2.5, 18)

  const portraitCanvas = document.createElement('canvas')
  portraitCanvas.width = 560
  portraitCanvas.height = 620
  const portraitContext = portraitCanvas.getContext('2d', { willReadFrequently: true })
  const image = new Image()
  image.crossOrigin = 'anonymous'
  image.src = 'https://avatars.githubusercontent.com/u/270143563?v=4'

  const portraitReady = new Promise((resolve) => {
    image.onload = () => {
      portraitContext.fillStyle = '#000'
      portraitContext.fillRect(0, 0, portraitCanvas.width, portraitCanvas.height)
      const scale = Math.min(portraitCanvas.width / image.width, portraitCanvas.height / image.height)
      const width = image.width * scale
      const height = image.height * scale
      portraitContext.drawImage(image, (portraitCanvas.width - width) / 2, (portraitCanvas.height - height) / 2, width, height)
      resolve(getSamples(portraitCanvas, count, 5.35, 5.95, 28))
    }
    image.onerror = () => resolve(name)
  })

  return { name, portraitReady }
}

export function Hero() {
  const rootRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 700px)').matches
    const count = mobile ? 12500 : 26000
    let renderer
    let frame = 0
    let disposed = false
    let visible = true
    let visibilityObserver
    let portraitTargets
    const pointer = { x: 0, y: 0 }
    const scroll = { progress: 0 }

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !mobile, powerPreference: 'high-performance' })
    } catch {
      canvas.hidden = true
      return undefined
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)
    camera.position.set(0, 0, 10)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6))
    renderer.outputColorSpace = THREE.SRGBColorSpace

    const targets = buildTargets(count)
    const spread = new Float32Array(count * 3)
    const positions = new Float32Array(targets.name.positions)
    const colors = new Float32Array(targets.name.colors)

    for (let i = 0; i < count; i += 1) {
      const index = i * 3
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const radius = 1.8 + Math.random() * 3.2
      spread[index] = Math.sin(phi) * Math.cos(theta) * radius
      spread[index + 1] = Math.sin(phi) * Math.sin(theta) * radius
      spread[index + 2] = Math.cos(phi) * radius
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const material = new THREE.PointsMaterial({
      size: mobile ? 0.025 : 0.018,
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    const resize = () => {
      const width = root.clientWidth
      const height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    const updateScroll = () => {
      const rect = root.getBoundingClientRect()
      const travel = Math.max(1, root.offsetHeight - window.innerHeight)
      scroll.progress = clamp(-rect.top / travel, 0, 1)
    }

    const movePointer = (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const render = () => {
      if (disposed) return
      const progress = reducedMotion ? 0.42 : scroll.progress
      const morph = clamp((progress - 0.06) / 0.65, 0, 1)
      const eased = morph * morph * (3 - 2 * morph)
      const portrait = portraitTargets || targets.name

      for (let i = 0; i < count; i += 1) {
        const index = i * 3
        const scatter = clamp((progress - 0.88) / 0.12, 0, 1)
        const drift = Math.sin(i * 0.013 + performance.now() * 0.00032) * 0.012
        const targetX = mix(targets.name.positions[index], portrait.positions[index], eased)
        const targetY = mix(targets.name.positions[index + 1], portrait.positions[index + 1], eased)
        const targetZ = mix(targets.name.positions[index + 2], portrait.positions[index + 2], eased)
        const dx = targetX - pointer.x * 0.48
        const dy = targetY - pointer.y * 0.38
        const distance = Math.sqrt(dx * dx + dy * dy)
        const push = !reducedMotion && distance < 0.72 ? (0.72 - distance) * 0.13 : 0

        positions[index] = targetX + spread[index] * scatter + (distance ? dx / distance * push : 0) + drift
        positions[index + 1] = targetY + spread[index + 1] * scatter + (distance ? dy / distance * push : 0)
        positions[index + 2] = targetZ + spread[index + 2] * scatter
        colors[index] = mix(targets.name.colors[index], portrait.colors[index], eased)
        colors[index + 1] = mix(targets.name.colors[index + 1], portrait.colors[index + 1], eased)
        colors[index + 2] = mix(targets.name.colors[index + 2], portrait.colors[index + 2], eased)
      }

      geometry.attributes.position.needsUpdate = true
      geometry.attributes.color.needsUpdate = true
      particles.position.x = eased * (mobile ? 0.55 : 1.45)
      particles.rotation.y = reducedMotion ? 0 : pointer.x * 0.035
      particles.rotation.x = reducedMotion ? 0 : -pointer.y * 0.025
      camera.position.x = reducedMotion ? 0 : pointer.x * 0.12
      camera.position.y = reducedMotion ? 0 : -pointer.y * 0.08
      camera.position.z = 10 - eased * 0.8 + clamp((progress - 0.88) / 0.12, 0, 1) * 1.2
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
      if (!reducedMotion && visible) frame = requestAnimationFrame(render)
    }

    const onResize = () => { resize(); updateScroll(); if (reducedMotion) render() }
    resize()
    updateScroll()
    targets.portraitReady.then((result) => {
      if (disposed) return
      portraitTargets = result
      if (reducedMotion) render()
    })
    visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reducedMotion) { cancelAnimationFrame(frame); render() }
      else if (!visible) { cancelAnimationFrame(frame); frame = 0 }
    }, { threshold: 0.01 })
    visibilityObserver.observe(root)
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', movePointer, { passive: true })
    render()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', movePointer)
      visibilityObserver?.disconnect()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <section className="hero" id="top" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero__sticky">
        <div className="hero__ambient hero__ambient--blue" aria-hidden="true" />
        <div className="hero__ambient hero__ambient--green" aria-hidden="true" />
        <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow">Independent developer · Product builder</p>
          <h1 id="hero-title">Ideas into <span>working products.</span></h1>
          <p className="hero__subtitle">I'm Harry Jees — an agentic full-stack developer and product builder exploring the space between software, intelligent systems and thoughtful experiences.</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#about">A little about me <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero__scroll-note"><span /> Scroll to see the work take shape</div>
        <div className="hero__side-note" aria-hidden="true">HARRY JEES / PORTFOLIO</div>
      </div>
    </section>
  )
}

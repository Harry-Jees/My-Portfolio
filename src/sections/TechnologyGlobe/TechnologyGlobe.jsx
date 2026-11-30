import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const groups = [
  {
    label: 'Frontend',
    items: [
      { name: 'React', slug: 'react', color: '61DAFB' },
      { name: 'React Native', slug: 'react', color: '61DAFB' },
      { name: 'TypeScript', slug: 'typescript', color: '3178C6' },
      { name: 'Node.js', slug: 'nodedotjs', color: '5FA04E' },
      { name: 'JavaScript', slug: 'javascript', color: 'F7DF1E' },
      { name: 'HTML5', slug: 'html5', color: 'E34F26' },
      { name: 'CSS3', slug: 'css3', color: '1572B6' },
      { name: 'Bootstrap', slug: 'bootstrap', color: '7952B3' },
      { name: 'shadcn/ui', slug: 'shadcnui', color: 'FFFFFF' },
    ],
  },
  {
    label: 'Languages & data',
    items: [
      { name: 'Python', slug: 'python', color: '3776AB' },
      { name: 'MySQL', slug: 'mysql', color: '4479A1' },
    ],
  },
  {
    label: '3D & motion',
    items: [
      { name: 'Three.js', slug: 'threedotjs', color: 'FFFFFF' },
      { name: 'GSAP', slug: 'gsap', color: '0AE448' },
      { name: 'Vite', slug: 'vite', color: '646CFF' },
      { name: 'Anime.js', slug: 'animejs', color: 'FFFFFF' },
      { name: 'Lenis', slug: '', color: 'FFFFFF' },
    ],
  },
  {
    label: 'Cloud & systems',
    items: [
      { name: 'Cloudflare', slug: 'cloudflare', color: 'F38020' },
      { name: 'Git', slug: 'git', color: 'F05032' },
      { name: 'GitHub', slug: 'github', color: 'FFFFFF' },
      { name: 'GitHub Actions', slug: 'githubactions', color: '2088FF' },
    ],
  },
  {
    label: 'AI & workflow',
    items: [
      { name: 'ChatGPT / OpenAI', slug: 'openai', color: 'FFFFFF' },
      { name: 'OpenAI Codex', slug: 'openai', color: 'FFFFFF' },
      { name: 'GitHub Copilot', slug: 'githubcopilot', color: 'FFFFFF' },
      { name: 'Hugging Face', slug: 'huggingface', color: 'FFD21E' },
      { name: 'Google Antigravity', slug: 'google', color: '4285F4' },
    ],
  },
]

const technologies = groups.flatMap((group) => group.items.map((item) => ({ ...item, category: group.label })))
const categoryNames = ['All tools', ...groups.map((group) => group.label)]

function positionsOnSphere(count, radius) {
  const points = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / Math.max(1, count - 1)) * 2
    const ring = Math.sqrt(1 - y * y)
    const angle = goldenAngle * index
    points.push(new THREE.Vector3(Math.cos(angle) * ring * radius, y * radius, Math.sin(angle) * ring * radius))
  }
  return points
}

function makeFallbackTexture(label) {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const context = canvas.getContext('2d')
  context.fillStyle = '#111c2a'
  context.beginPath()
  context.roundRect(8, 8, 112, 112, 28)
  context.fill()
  context.strokeStyle = 'rgba(130,190,255,.55)'
  context.lineWidth = 2
  context.stroke()
  context.fillStyle = '#e9f3ff'
  context.font = '700 48px Manrope, sans-serif'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(label.slice(0, 2).toUpperCase(), 64, 66)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export function TechnologyGlobe() {
  const canvasRef = useRef(null)
  const wrapperRef = useRef(null)
  const [category, setCategory] = useState('All tools')
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const categoryRef = useRef(category)
  const selectedRef = useRef(selected)
  const hoveredRef = useRef(hovered)
  categoryRef.current = category
  selectedRef.current = selected
  hoveredRef.current = hovered
  const filtered = useMemo(
    () => category === 'All tools' ? technologies : technologies.filter((item) => item.category === category),
    [category],
  )

  useEffect(() => {
    const wrapper = wrapperRef.current
    const canvas = canvasRef.current
    const aura = wrapper?.querySelector('.globe-visual__aura')
    if (!wrapper || !canvas || !aura) return undefined
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(canvas, {
        yPercent: -7,
        ease: 'none',
        scrollTrigger: { trigger: wrapper, start: 'top bottom', end: 'bottom top', scrub: 0.7, invalidateOnRefresh: true },
      })
      gsap.to(aura, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: wrapper, start: 'top bottom', end: 'bottom top', scrub: 0.7, invalidateOnRefresh: true },
      })
    })
    return () => mm.revert()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const wrapper = wrapperRef.current
    if (!canvas || !wrapper) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer
    let frame = 0
    let disposed = false
    let visible = false
    let visibilityObserver
    let resizeObserver
    const textureLoader = new THREE.TextureLoader()
    textureLoader.setCrossOrigin('anonymous')

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      canvas.hidden = true
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40)
    camera.position.set(0, 0, 7.6)

    const globe = new THREE.Group()
    scene.add(globe)

    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(2.05, 44, 32),
      new THREE.MeshBasicMaterial({ color: 0x7891a7, wireframe: true, transparent: true, opacity: 0.13 }),
    )
    globe.add(shell)

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(2.13, 48, 36),
      new THREE.MeshBasicMaterial({ color: 0x176bff, side: THREE.BackSide, transparent: true, opacity: 0.045 }),
    )
    globe.add(atmosphere)

    const points = positionsOnSphere(technologies.length, 2.16)
    const positions = new Float32Array(points.flatMap((point) => [point.x, point.y, point.z]))
    const pointGeometry = new THREE.BufferGeometry()
    pointGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pointCloud = new THREE.Points(
      pointGeometry,
      new THREE.PointsMaterial({ color: 0x39d98a, size: 0.035, transparent: true, opacity: 0.5 }),
    )
    globe.add(pointCloud)

    const linkPositions = []
    points.forEach((point, index) => {
      const neighbor = points[(index + 5) % points.length]
      linkPositions.push(point.x, point.y, point.z, neighbor.x, neighbor.y, neighbor.z)
    })
    const linksGeometry = new THREE.BufferGeometry()
    linksGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linkPositions, 3))
    const links = new THREE.LineSegments(
      linksGeometry,
      new THREE.LineBasicMaterial({ color: 0x286fc4, transparent: true, opacity: 0.17 }),
    )
    globe.add(links)

    const equator = new THREE.Mesh(
      new THREE.TorusGeometry(2.43, 0.006, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0x39d98a, transparent: true, opacity: 0.5 }),
    )
    equator.rotation.x = 1.12
    equator.rotation.z = -0.22
    globe.add(equator)

    const sprites = []
    const iconMaterials = []
    technologies.forEach((technology, index) => {
      const material = new THREE.SpriteMaterial({
        map: makeFallbackTexture(technology.name),
        transparent: true,
        depthWrite: false,
        opacity: 1,
      })
      const sprite = new THREE.Sprite(material)
      sprite.position.copy(points[index])
      sprite.scale.setScalar(0.31)
      sprite.userData = { index, technology }
      globe.add(sprite)
      sprites.push(sprite)
      iconMaterials.push(material)

      if (!technology.slug) return
      textureLoader.load(
        `https://cdn.simpleicons.org/${technology.slug}/${technology.color}`,
        (texture) => {
          if (disposed) {
            texture.dispose()
            return
          }
          texture.colorSpace = THREE.SRGBColorSpace
          const previous = material.map
          material.map = texture
          material.needsUpdate = true
          previous?.dispose()
        },
        undefined,
        () => {
          // Keep the readable monogram fallback if an upstream icon is unavailable.
        },
      )
    })

    const raycaster = new THREE.Raycaster()
    raycaster.params.Sprite = { threshold: 0.1 }
    const pointer = new THREE.Vector2()
    const rotation = { x: -0.12, y: 0.2 }
    const velocity = { x: 0, y: 0 }
    let pointerDown = false
    let dragged = false
    let lastX = 0
    let lastY = 0
    let activeSprite = null

    const resize = () => {
      const bounds = wrapper.getBoundingClientRect()
      const width = Math.max(1, bounds.width)
      const height = Math.max(1, bounds.height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    const hitTest = (event) => {
      const bounds = canvas.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(sprites, false)
      return hits.length ? hits[0].object : null
    }

    const onPointerDown = (event) => {
      pointerDown = true
      dragged = false
      lastX = event.clientX
      lastY = event.clientY
      velocity.x = 0
      velocity.y = 0
      canvas.setPointerCapture?.(event.pointerId)
    }

    const onPointerMove = (event) => {
      if (pointerDown) {
        const dx = event.clientX - lastX
        const dy = event.clientY - lastY
        if (Math.abs(dx) + Math.abs(dy) > 2) dragged = true
        rotation.y += dx * 0.006
        rotation.x += dy * 0.006
        velocity.y = dx * 0.0009
        velocity.x = dy * 0.0009
        lastX = event.clientX
        lastY = event.clientY
        setHovered(null)
        return
      }
      const sprite = hitTest(event)
      activeSprite = sprite
      setHovered(sprite?.userData.technology.name || null)
      canvas.style.cursor = sprite ? 'pointer' : 'grab'
    }

    const onPointerUp = (event) => {
      if (!pointerDown) return
      pointerDown = false
      if (!dragged) {
        const sprite = hitTest(event)
        if (sprite) setSelected(sprite.userData.technology)
      }
    }

    const onPointerLeave = () => {
      if (pointerDown) return
      activeSprite = null
      setHovered(null)
    }

    const render = () => {
      if (disposed) return
      if (!reducedMotion && !pointerDown) {
        rotation.y += velocity.y
        rotation.x += velocity.x
        velocity.x *= 0.965
        velocity.y *= 0.965
        rotation.x += (-0.12 - rotation.x) * 0.0008
      }
      globe.rotation.x = rotation.x
      globe.rotation.y = rotation.y
      const activeName = hoveredRef.current || selectedRef.current?.name
      sprites.forEach((sprite) => {
        const isActive = sprite.userData.technology.name === activeName
        const isVisible = categoryRef.current === 'All tools' || sprite.userData.technology.category === categoryRef.current
        sprite.visible = isVisible
        const size = isActive ? 0.43 : 0.31
        sprite.scale.setScalar(size)
        sprite.material.opacity = isActive ? 1 : 0.92
      })
      renderer.render(scene, camera)
      if (!reducedMotion && visible) frame = requestAnimationFrame(render)
    }

    visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reducedMotion) {
        cancelAnimationFrame(frame)
        render()
      } else if (!visible) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }, { threshold: 0.01 })
    visibilityObserver.observe(wrapper)
    resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(wrapper)
    resize()
    canvas.style.cursor = 'grab'
    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)
    canvas.addEventListener('pointerleave', onPointerLeave)
    render()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      visibilityObserver?.disconnect()
      resizeObserver?.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      shell.geometry.dispose()
      shell.material.dispose()
      atmosphere.geometry.dispose()
      atmosphere.material.dispose()
      pointGeometry.dispose()
      pointCloud.material.dispose()
      linksGeometry.dispose()
      links.material.dispose()
      equator.geometry.dispose()
      equator.material.dispose()
      iconMaterials.forEach((material) => {
        material.map?.dispose()
        material.dispose()
      })
      renderer.dispose()
    }
  }, [])

  return (
    <section className="section technology-section theme-dark" id="technology" aria-labelledby="technology-title">
      <div className="section-shell section-shell--wide">
        <div className="technology-heading" data-reveal>
          <div>
            <p className="eyebrow">Tools / the working ecosystem</p>
            <h2 id="technology-title">The tools behind <span>the work.</span></h2>
          </div>
          <p className="section-lead">A living map of the technologies and creative tools I use to shape products, interfaces and intelligent systems.</p>
        </div>

        <div className="technology-filters" role="group" aria-label="Filter technology categories">
          {categoryNames.map((name) => (
            <button
              type="button"
              className={category === name ? 'technology-filter is-active' : 'technology-filter'}
              key={name}
              onClick={() => { setCategory(name); setSelected(null) }}
              aria-pressed={category === name}
            >
              {name}
              {name === 'All tools' && <span>{technologies.length}</span>}
            </button>
          ))}
        </div>

        <div className="globe-layout" data-reveal="soft">
          <div className="globe-visual" ref={wrapperRef}>
            <div className="globe-visual__aura" aria-hidden="true" />
            <canvas
              ref={canvasRef}
              className="globe-canvas"
              aria-label="Interactive technology globe. Drag with a mouse or finger to rotate. Tap an icon to select it."
            />
            <div className="globe-hint" aria-hidden="true"><span /> Drag to rotate <i>·</i> Tap a logo to inspect</div>
            <span className="globe-caption">{filtered.length} tools · {category === 'All tools' ? 'all categories' : category}</span>
          </div>
          <div className="globe-copy">
            <p className="eyebrow">{selected ? selected.category : hovered ? 'Technology' : 'Explore the ecosystem'}</p>
            <h3>{selected?.name || hovered || 'A toolkit that keeps evolving.'}</h3>
            <p>{selected ? `${selected.name} is part of my ${selected.category.toLowerCase()} toolkit.` : 'The globe is directly interactive. Rotate it freely, then filter the ecosystem by discipline to explore the tools behind my projects.'}</p>
            <div className="globe-key">
              <span><i className="globe-key__blue" /> Connected systems</span>
              <span><i className="globe-key__green" /> Official brand marks</span>
            </div>
            <p className="globe-note">Brand marks are served as SVGs from Simple Icons. Artwork is CC0; trademarks remain the property of their respective owners.</p>
          </div>
        </div>

        <div className="technology-directory" aria-label="Technology directory">
          {groups.map((group) => (
            <div className="technology-directory__group" key={group.label}>
              <span>{group.label}</span>
              <p>{group.items.map((item) => item.name).join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const technologies = [
  'React', 'JavaScript', 'Python', 'HTML', 'CSS',
  'Three.js', 'GSAP', 'Vite', 'MySQL', 'Cloudflare Workers',
  'Git', 'GitHub', 'Bootstrap', 'shadcn/ui', 'Lenis',
]

function positionsOnSphere(count, radius) {
  const result = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2
    const ringRadius = Math.sqrt(1 - y * y)
    const theta = goldenAngle * index
    result.push(new THREE.Vector3(
      Math.cos(theta) * ringRadius * radius,
      y * radius,
      Math.sin(theta) * ringRadius * radius,
    ))
  }
  return result
}

export function TechnologyGlobe() {
  const canvasRef = useRef(null)
  const wrapperRef = useRef(null)
  const [tooltip, setTooltip] = useState(null)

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

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      canvas.hidden = true
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40)
    camera.position.set(0, 0, 7.5)

    const globe = new THREE.Group()
    scene.add(globe)
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(2.05, 30, 22),
      new THREE.MeshBasicMaterial({ color: 0x63717d, wireframe: true, transparent: true, opacity: 0.22 }),
    )
    globe.add(sphere)

    const points = positionsOnSphere(technologies.length, 2.12)
    const pointGeometry = new THREE.BufferGeometry()
    pointGeometry.setFromPoints(points)
    const pointMaterial = new THREE.PointsMaterial({
      color: 0x39d98a,
      size: 0.095,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.95,
    })
    const nodes = new THREE.Points(pointGeometry, pointMaterial)
    nodes.userData.technologies = technologies
    globe.add(nodes)

    const connectorVertices = []
    points.forEach((point, index) => {
      const next = points[(index + 4) % points.length]
      connectorVertices.push(point.x, point.y, point.z, next.x, next.y, next.z)
    })
    const connectorGeometry = new THREE.BufferGeometry()
    connectorGeometry.setAttribute('position', new THREE.Float32BufferAttribute(connectorVertices, 3))
    const connectorLines = new THREE.LineSegments(
      connectorGeometry,
      new THREE.LineBasicMaterial({ color: 0x176bff, transparent: true, opacity: 0.24 }),
    )
    globe.add(connectorLines)

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.006, 6, 140),
      new THREE.MeshBasicMaterial({ color: 0x176bff, transparent: true, opacity: 0.52 }),
    )
    halo.rotation.x = 1.02
    halo.rotation.y = 0.32
    globe.add(halo)

    const raycaster = new THREE.Raycaster()
    raycaster.params.Points.threshold = 0.16
    const pointer = new THREE.Vector2()
    const target = { x: 0, y: 0 }
    let activeIndex = -1

    const resize = () => {
      const bounds = wrapper.getBoundingClientRect()
      const width = Math.max(1, bounds.width)
      const height = Math.max(1, bounds.height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    const onPointerMove = (event) => {
      const bounds = canvas.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1
      target.x = pointer.x
      target.y = pointer.y
      raycaster.setFromCamera(pointer, camera)
      const intersections = raycaster.intersectObject(nodes)
      if (intersections.length) {
        const index = intersections[0].index
        activeIndex = index
        setTooltip({
          name: technologies[index],
          x: event.clientX - bounds.left,
          y: event.clientY - bounds.top,
        })
      } else {
        activeIndex = -1
        setTooltip(null)
      }
    }

    const onPointerLeave = () => {
      activeIndex = -1
      setTooltip(null)
      target.x = 0
      target.y = 0
    }

    const render = () => {
      if (disposed) return
      if (!reducedMotion) {
        globe.rotation.y += 0.0015
        globe.rotation.x += (target.y * 0.12 - globe.rotation.x) * 0.025
        globe.rotation.z += (target.x * 0.08 - globe.rotation.z) * 0.025
      }
      pointMaterial.size = activeIndex >= 0 ? 0.12 : 0.095
      renderer.render(scene, camera)
      if (!reducedMotion && visible) frame = requestAnimationFrame(render)
    }

    visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reducedMotion) { cancelAnimationFrame(frame); render() }
      else if (!visible) { cancelAnimationFrame(frame); frame = 0 }
    }, { threshold: 0.01 })
    visibilityObserver.observe(wrapper)
    const observer = new ResizeObserver(resize)
    observer.observe(wrapper)
    resize()
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerleave', onPointerLeave)
    render()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      visibilityObserver?.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      sphere.geometry.dispose()
      sphere.material.dispose()
      pointGeometry.dispose()
      pointMaterial.dispose()
      connectorGeometry.dispose()
      connectorLines.material.dispose()
      halo.geometry.dispose()
      halo.material.dispose()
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
          <p className="section-lead">A changing toolkit across interfaces, application development and interactive experiences.</p>
        </div>

        <div className="globe-layout" data-reveal="soft">
          <div className="globe-visual" ref={wrapperRef}>
            <div className="globe-visual__aura" aria-hidden="true" />
            <canvas ref={canvasRef} className="globe-canvas" aria-label="Interactive globe of technologies. Hover over a node to reveal its name." />
            {tooltip && (
              <div className="globe-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>
                {tooltip.name}
              </div>
            )}
            <span className="globe-caption">15 technologies · interactive globe</span>
          </div>
          <div className="globe-copy">
            <p className="eyebrow">Hover to explore</p>
            <h3>Tools are part of the process, not the point.</h3>
            <p>The technologies shown here are the tools I work with to bring ideas to life. The capabilities section above is about what I do with them.</p>
            <div className="globe-key">
              <span><i className="globe-key__blue" /> Connected systems</span>
              <span><i className="globe-key__green" /> Technology nodes</span>
            </div>
          </div>
        </div>
        <ul className="visually-hidden" aria-label="Technologies represented in the globe">
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
    </section>
  )
}

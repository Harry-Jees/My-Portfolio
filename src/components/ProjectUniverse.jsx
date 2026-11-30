import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const worlds = [
  { name: 'Teddy Bud', color: 0xd99a73, geometry: 'soft' },
  { name: 'ETHER', color: 0x2789ff, geometry: 'cube' },
  { name: 'Titan', color: 0x9aaebf, geometry: 'octa' },
  { name: 'CUDL', color: 0x6ca7ff, geometry: 'knot' },
  { name: 'Youth Korp', color: 0x55d69a, geometry: 'ico' },
]

function createWorldGeometry(type) {
  if (type === 'soft') return new THREE.IcosahedronGeometry(0.58, 2)
  if (type === 'cube') return new RoundedBoxGeometry(0.92, 0.92, 0.92, 4, 0.12)
  if (type === 'octa') return new THREE.OctahedronGeometry(0.68, 1)
  if (type === 'knot') return new THREE.TorusKnotGeometry(0.42, 0.13, 110, 12)
  return new THREE.IcosahedronGeometry(0.62, 1)
}

export function ProjectUniverse({ onSelect }) {
  const canvasRef = useRef(null)
  const wrapperRef = useRef(null)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrapper = wrapperRef.current
    if (!canvas || !wrapper) return undefined

    let renderer
    let frame = 0
    let disposed = false
    let visible = false
    let visibilityObserver
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      canvas.hidden = true
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 50)
    camera.position.set(0, 0.2, 9)
    scene.add(new THREE.AmbientLight(0xb6d5ff, 1.1))
    const keyLight = new THREE.PointLight(0x398fff, 32, 22)
    keyLight.position.set(-3, 4, 5)
    scene.add(keyLight)
    const fillLight = new THREE.PointLight(0x39d98a, 24, 18)
    fillLight.position.set(4, -3, 1)
    scene.add(fillLight)

    const world = new THREE.Group()
    scene.add(world)
    const pickables = []
    const worldObjects = []
    const linePositions = []

    worlds.forEach((item, index) => {
      const group = new THREE.Group()
      const x = (index - 2) * 1.72
      const y = Math.sin(index * 1.35) * 0.42
      const z = Math.cos(index * 1.18) * 0.42
      group.position.set(x, y, z)

      const material = new THREE.MeshStandardMaterial({
        color: item.color,
        metalness: 0.58,
        roughness: 0.28,
        emissive: item.color,
        emissiveIntensity: 0.12,
      })
      const mesh = new THREE.Mesh(createWorldGeometry(item.geometry), material)
      mesh.userData.index = index
      group.add(mesh)

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.88, 0.008, 6, 90),
        new THREE.MeshBasicMaterial({ color: item.color, transparent: true, opacity: 0.54 }),
      )
      halo.rotation.set(0.9 + index * 0.1, 0.35 + index * 0.08, 0.2)
      group.add(halo)

      const innerRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.58, 0.004, 5, 80),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 }),
      )
      innerRing.rotation.set(1.1, 0.4, 0.8)
      group.add(innerRing)

      world.add(group)
      pickables.push(mesh)
      worldObjects.push({ group, mesh, halo, baseY: y, phase: index * 1.3 })
      linePositions.push(x, y, z)
    })

    const connectors = []
    for (let i = 0; i < worlds.length - 1; i += 1) {
      connectors.push(...linePositions.slice(i * 3, i * 3 + 3), ...linePositions.slice((i + 1) * 3, (i + 1) * 3 + 3))
    }
    const connectorGeometry = new THREE.BufferGeometry()
    connectorGeometry.setAttribute('position', new THREE.Float32BufferAttribute(connectors, 3))
    const connectorLines = new THREE.LineSegments(
      connectorGeometry,
      new THREE.LineBasicMaterial({ color: 0x5b88bf, transparent: true, opacity: 0.32 }),
    )
    world.add(connectorLines)

    const starPositions = new Float32Array(250 * 3)
    for (let i = 0; i < 250; i += 1) {
      starPositions[i * 3] = (Math.random() - 0.5) * 13
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 5.6
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1
    }
    const starGeometry = new THREE.BufferGeometry()
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({ color: 0x9eb8d0, size: 0.012, transparent: true, opacity: 0.55 }),
    )
    scene.add(stars)

    const raycaster = new THREE.Raycaster()
    raycaster.params.Points.threshold = 0.12
    const pointer = new THREE.Vector2()
    const pointerTarget = { x: 0, y: 0 }
    let hoveredIndex = -1

    const resize = () => {
      const bounds = wrapper.getBoundingClientRect()
      camera.aspect = Math.max(1, bounds.width) / Math.max(1, bounds.height)
      camera.updateProjectionMatrix()
      renderer.setSize(Math.max(1, bounds.width), Math.max(1, bounds.height), false)
    }

    const updateHover = (event) => {
      const bounds = canvas.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1
      pointerTarget.x = pointer.x
      pointerTarget.y = pointer.y
      raycaster.setFromCamera(pointer, camera)
      const intersections = raycaster.intersectObjects(pickables, false)
      if (intersections.length) {
        hoveredIndex = intersections[0].object.userData.index
        setHovered({
          name: worlds[hoveredIndex].name,
          x: event.clientX - bounds.left,
          y: event.clientY - bounds.top,
        })
        canvas.style.cursor = 'pointer'
      } else {
        hoveredIndex = -1
        setHovered(null)
        canvas.style.cursor = 'grab'
      }
    }

    const clearHover = () => {
      hoveredIndex = -1
      setHovered(null)
      pointerTarget.x = 0
      pointerTarget.y = 0
      canvas.style.cursor = 'grab'
    }

    const selectWorld = () => {
      if (hoveredIndex >= 0) onSelect?.(hoveredIndex)
    }

    const render = () => {
      if (disposed) return
      const time = performance.now() * 0.001
      if (!reducedMotion) {
        world.rotation.y += (pointerTarget.x * 0.12 - world.rotation.y) * 0.018 + 0.00065
        world.rotation.x += (pointerTarget.y * 0.08 - world.rotation.x) * 0.018
        worldObjects.forEach((item, index) => {
          item.group.position.y = item.baseY + Math.sin(time * 0.8 + item.phase) * 0.08
          item.mesh.rotation.x += 0.002 + index * 0.00015
          item.mesh.rotation.y += 0.0035
          item.halo.rotation.z += 0.0015
          const selected = index === hoveredIndex
          item.mesh.scale.setScalar(selected ? 1.13 : 1)
        })
        stars.rotation.y -= 0.00008
      }
      renderer.render(scene, camera)
      if (!reducedMotion && visible) frame = requestAnimationFrame(render)
    }

    visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reducedMotion) { cancelAnimationFrame(frame); render() }
      else if (!visible) { cancelAnimationFrame(frame); frame = 0 }
    }, { threshold: 0.01 })
    visibilityObserver.observe(wrapper)
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(wrapper)
    resize()
    canvas.addEventListener('pointermove', updateHover)
    canvas.addEventListener('pointerleave', clearHover)
    canvas.addEventListener('click', selectWorld)
    render()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver?.disconnect()
      canvas.removeEventListener('pointermove', updateHover)
      canvas.removeEventListener('pointerleave', clearHover)
      canvas.removeEventListener('click', selectWorld)
      worldObjects.forEach((item) => {
        item.mesh.geometry.dispose()
        item.mesh.material.dispose()
        item.halo.geometry.dispose()
        item.halo.material.dispose()
        item.group.children[2].geometry.dispose()
        item.group.children[2].material.dispose()
      })
      connectorGeometry.dispose()
      connectorLines.material.dispose()
      starGeometry.dispose()
      stars.material.dispose()
      renderer.dispose()
    }
  }, [onSelect])

  return (
    <div className="projects-universe" ref={wrapperRef} data-reveal="soft">
      <div className="projects-universe__label">
        <span>PROJECT UNIVERSE</span>
        <small>Hover a structure · Select to explore</small>
      </div>
      <canvas ref={canvasRef} className="projects-universe__canvas" aria-label="Interactive 3D project universe. Hover over a project structure to identify it and select it to jump to its details." />
      {hovered && <div className="projects-universe__tooltip" style={{ left: hovered.x, top: hovered.y }}>{hovered.name} <span>↗</span></div>}
      <span className="projects-universe__hint">A small universe of things in motion</span>
    </div>
  )
}

import { useEffect } from 'react'

export function SceneDepth() {
  useEffect(() => {
    const scenes = [...document.querySelectorAll('.scene')]
    let frame = 0
    let ticking = false
    const update = () => {
      ticking = false
      const viewport = window.innerHeight || 1
      scenes.forEach((scene) => {
        const rect = scene.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const distance = (center - viewport / 2) / viewport
        const proximity = Math.max(-1, Math.min(1, distance / 2.2))
        const depth = Math.abs(proximity) * 100
        const tilt = proximity * -1.8
        scene.style.setProperty('--scene-proximity', proximity.toFixed(3))
        scene.style.setProperty('--scene-depth', depth.toFixed(2))
        scene.style.setProperty('--scene-tilt', tilt.toFixed(2))
      })
    }
    const requestUpdate = () => {
      if (ticking) return
      ticking = true
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  return null
}

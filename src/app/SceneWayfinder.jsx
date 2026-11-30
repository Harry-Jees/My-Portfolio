import { useEffect, useRef, useState } from 'react'

const scenes = [
  { id: 'hero', label: 'Arrival' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'projects', label: 'Work' },
  { id: 'youth-korp', label: 'Youth Korp' },
  { id: 'journey', label: 'Journey' },
  { id: 'knowledge', label: 'Knowledge' },
  { id: 'contact', label: 'Contact' },
]

export function SceneWayfinder() {
  const [activeScene, setActiveScene] = useState('hero')
  const observerRef = useRef(null)

  useEffect(() => {
    const elements = scenes
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActiveScene(visible.target.id)
      },
      { threshold: [0.18, 0.38, 0.62], rootMargin: '-18% 0px -18% 0px' },
    )
    elements.forEach((element) => observerRef.current.observe(element))
    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <nav className="scene-wayfinder" aria-label="Portfolio scenes">
      <span className="scene-wayfinder__line" aria-hidden="true" />
      <ol>
        {scenes.map((scene, index) => (
          <li key={scene.id}>
            <a
              className={activeScene === scene.id ? 'is-active' : ''}
              href={`#${scene.id}`}
              aria-current={activeScene === scene.id ? 'location' : undefined}
            >
              <span className="scene-wayfinder__index">0{index + 1}</span>
              <span className="scene-wayfinder__label">{scene.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

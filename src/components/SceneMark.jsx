export function SceneMark({ kind = 'capabilities' }) {
  if (kind === 'capabilities') {
    return (
      <svg className="scene-mark scene-mark--capabilities" viewBox="0 0 100 100" role="img" aria-label="Connected capability network">
        <circle cx="50" cy="50" r="18" />
        <circle cx="50" cy="50" r="7" />
        <path d="M50 32V18M65 41l13-8M65 59l13 8M50 68v14M35 59l-13 8M35 41l-13-8" />
        <circle cx="50" cy="14" r="4" /><circle cx="82" cy="31" r="4" />
        <circle cx="82" cy="69" r="4" /><circle cx="50" cy="86" r="4" />
        <circle cx="18" cy="69" r="4" /><circle cx="18" cy="31" r="4" />
      </svg>
    )
  }
  return null
}

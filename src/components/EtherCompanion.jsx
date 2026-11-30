import { useEffect, useRef, useState } from 'react'

const welcomeMessage = {
  role: 'assistant',
  content: "I'm ETHER, your guide to Harry's work. Ask me about a project, capability, or the technologies behind this portfolio.",
}

const quickPrompts = ['Tell me about Teddy Bud', 'What does Harry build?', 'Which tools does he use?']

export function EtherCompanion() {
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [messages, setMessages] = useState([welcomeMessage])
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [connectionError, setConnectionError] = useState('')
  const inputRef = useRef(null)
  const panelRef = useRef(null)
  const launcherRef = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    inputRef.current?.focus()
    return () => launcherRef.current?.focus()
  }, [open])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    messagesEndRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'end' })
  }, [messages, sending])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const sendMessage = async (event) => {
    event?.preventDefault()
    const text = message.trim()
    if (!text || sending) return
    const nextMessages = [...messages, { role: 'user', content: text }]
    setMessages(nextMessages)
    setMessage('')
    setSending(true)
    setConnectionError('')

    try {
      const response = await fetch('/api/ether', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: nextMessages.slice(-8).map((item) => ({ role: item.role, content: item.content })),
        }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'ETHER could not respond right now.')
      setMessages((current) => [...current, { role: 'assistant', content: data.reply }])
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'Something went wrong.'
      setConnectionError(detail)
      setMessages((current) => [...current, {
        role: 'assistant',
        content: 'I could not reach my assistant service just now. You can still explore the sections, or try again in a moment.',
      }])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="ether-root">
      {open && (
        <section className="ether-panel" ref={panelRef} role="dialog" aria-modal="false" aria-labelledby="ether-panel-title">
          <header className="ether-panel__header">
            <div className="ether-panel__identity">
              <span className="ether-panel__status" />
              <div>
                <strong id="ether-panel-title">ETHER</strong>
                <small>Portfolio companion</small>
              </div>
            </div>
            <button type="button" className="ether-panel__close" onClick={() => setOpen(false)} aria-label="Close ETHER">×</button>
          </header>
          <div className="ether-panel__messages" aria-live="polite" aria-busy={sending}>
            {messages.map((item, index) => (
              <div className={'ether-message ether-message--' + item.role} key={index}>
                {item.content}
              </div>
            ))}
            {sending && <div className="ether-message ether-message--assistant ether-message--typing"><span /><span /><span /></div>}
            {connectionError && <p className="ether-panel__error">{connectionError}</p>}
            <div ref={messagesEndRef} />
          </div>
          {messages.length === 1 && (
            <div className="ether-prompts">
              <span>Try asking</span>
              {quickPrompts.map((prompt) => (
                <button type="button" key={prompt} onClick={() => setMessage(prompt)}>{prompt} <span aria-hidden="true">↗</span></button>
              ))}
            </div>
          )}
          <form className="ether-composer" onSubmit={sendMessage}>
            <label className="visually-hidden" htmlFor="ether-message">Message ETHER</label>
            <input
              id="ether-message"
              ref={inputRef}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask about the work..."
              maxLength={1200}
            />
            <button type="submit" disabled={!message.trim() || sending} aria-label="Send message">↑</button>
          </form>
          <p className="ether-panel__footnote">ETHER uses a secured server-side connection when configured.</p>
        </section>
      )}

      <button
        ref={launcherRef}
        className={hovered ? 'ether-launcher is-hovered' : 'ether-launcher'}
        type="button"
        aria-expanded={open}
        aria-label={open ? 'Close ETHER assistant' : 'Open ETHER assistant'}
        onClick={() => setOpen((current) => !current)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span className="ether-launcher__aura" />
        <span className="ether-cube" aria-hidden="true">
          <span className="ether-cube__face ether-cube__face--front">
            <span className="ether-cube__eyes"><i /><i /></span>
            <span className="ether-cube__mouth" />
          </span>
          <span className="ether-cube__face ether-cube__face--back" />
          <span className="ether-cube__face ether-cube__face--right" />
          <span className="ether-cube__face ether-cube__face--left" />
          <span className="ether-cube__face ether-cube__face--top" />
          <span className="ether-cube__face ether-cube__face--bottom" />
        </span>
        <span className="ether-launcher__label">ETHER</span>
      </button>
    </div>
  )
}

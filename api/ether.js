const systemPrompt = [
  "You are ETHER, the concise portfolio companion for Harry Jees.",
  "Help visitors understand Harry's work, capabilities, projects and technologies.",
  "Be professional, warm and direct. Do not invent achievements, experience, project status or technologies.",
  "Portfolio facts: Harry describes his work as Agentic Full-Stack Developer & Product Builder.",
  "Projects: Teddy Bud is a privacy-conscious emotional companion product; ETHER is a personal intelligent agent in development; Titan is an autonomous agent project in development; CUDL means Creative Unified Design Language and is in development; Youth Korp is a student-focused project incubation community.",
  "Capabilities include AI and agentic development, full-stack product building, interface and interaction design, and product thinking.",
  "The technology ecosystem includes React, JavaScript, Python, HTML, CSS, Three.js, GSAP, Vite, MySQL, Cloudflare Workers, Git, GitHub, Bootstrap, shadcn/ui and Lenis.",
  "For contact, direct visitors to harryjees@gmail.com, github.com/Harry-Jees, and linkedin.com/in/harry-jees.",
  "Do not claim a project has a public demo unless the visitor is given a verified link. When uncertain, say so."
].join(" ")

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiUrl = process.env.ETHER_API_URL
  const apiKey = process.env.ETHER_API_KEY
  const model = process.env.ETHER_MODEL

  if (!apiUrl || !apiKey || !model) {
    return res.status(503).json({
      error: 'ETHER is not connected yet. Configure ETHER_API_URL, ETHER_API_KEY and ETHER_MODEL in the deployment environment.',
    })
  }

  const message = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 1200) : ''
  if (!message) return res.status(400).json({ error: 'A message is required.' })

  const history = Array.isArray(req.body?.history)
    ? req.body.history.slice(-8).map((item) => ({
        role: item?.role === 'assistant' ? 'assistant' : 'user',
        content: typeof item?.content === 'string' ? item.content.slice(0, 1200) : '',
      })).filter((item) => item.content)
    : []

  try {
    const upstream = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + apiKey,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: systemPrompt }, ...history],
        temperature: 0.5,
        max_tokens: 450,
      }),
    })

    const payload = await upstream.json().catch(() => ({}))
    if (!upstream.ok) {
      return res.status(502).json({ error: 'The assistant provider returned an error. Please try again shortly.' })
    }

    const reply = payload?.choices?.[0]?.message?.content
    if (typeof reply !== 'string' || !reply.trim()) {
      return res.status(502).json({ error: 'The assistant returned an empty response.' })
    }

    return res.status(200).json({ reply: reply.trim() })
  } catch {
    return res.status(502).json({ error: 'The assistant service could not be reached.' })
  }
}

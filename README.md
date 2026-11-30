# Harry Jees — Portfolio

A fully rebuilt personal portfolio focused on product building, agentic development and interactive web experiences.

## Stack

- React + Vite
- Three.js for the particle portrait and technology globe
- CSS 3D for the persistent ETHER companion
- Responsive, reduced-motion-aware interactions

## ETHER deployment

The ETHER interface is included in the portfolio. To connect it to an OpenAI-compatible chat-completions endpoint, configure these server-side environment variables in Vercel:

- \`ETHER_API_URL\` — full chat-completions endpoint URL
- \`ETHER_API_KEY\` — provider API key (server-side only)
- \`ETHER_MODEL\` — model identifier

Never prefix these secrets with \`VITE_\`. The browser calls the same-origin \`/api/ether\` function; credentials remain on the server.

## Local development

\`\`\`bash
npm install
npm run dev
\`\`\`

Without the ETHER environment variables, the website still works; the assistant panel reports that its provider connection has not been configured.

import { useState } from 'react'

// Investor logos on the home page. Put the logo files in public/logos/ with these names.
// Use transparent PNGs or SVGs. Logos are shown in white; if a file is missing, the name shows as text.
// `height` is set per logo so a wide wordmark and a tall one look about the same size.
const BACKERS = [
  { name: 'General Catalyst', src: '/logos/general-catalyst.png', height: 42 },
  { name: 'Pear VC', src: '/logos/pear-vc.png', height: 60 },
]

function BackerLogo({ name, src, height }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="backer-fallback">{name}</span>
  return <img className="backer-logo" src={src} alt={name} style={{ height: `calc(${height}px * var(--logo-scale, 1))` }} onError={() => setFailed(true)} />
}

export default function Backers() {
  return (
    <footer className="backers">
      <span className="backers-label">Backed by:</span>
      <div className="backers-logos">
        {BACKERS.map((b) => (
          <BackerLogo key={b.name} {...b} />
        ))}
      </div>
    </footer>
  )
}

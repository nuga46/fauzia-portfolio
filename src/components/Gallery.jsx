import { useState } from 'react'
import { asset } from '../lib.js'
import { useLightbox } from './Lightbox.jsx'

// How many tiles the "screens" layout shows (1 large + 4 thumbnails). Extra images stay in the lightbox.
const SCREENS_VISIBLE = 5

// Renders a photo collage. Images whose files are missing are dropped; if none load, nothing renders.
// variant="screens" is for wide app screenshots: one large image on top and a row of thumbnails.
export default function Gallery({ images = [], className = '', variant }) {
  const [failed, setFailed] = useState(() => new Set())
  const openLightbox = useLightbox()

  const items = images
    .map(([file, alt]) => ({ src: asset(file), alt }))
    .filter((item) => !failed.has(item.src))

  if (items.length === 0) return null

  const screens = variant === 'screens'
  const visible = screens ? items.slice(0, SCREENS_VISIBLE) : items
  const hidden = items.length - visible.length
  const layout = screens ? 'collage-screens' : `collage-${Math.min(items.length, 4)}`

  return (
    <div className={`collage ${layout} ${className}`}>
      {visible.map((item, i) => {
        const more = hidden > 0 && i === visible.length - 1
        return (
          <button
            key={item.src}
            type="button"
            className="collage-item"
            onClick={() => openLightbox(items, i)}
            aria-label={more ? `${item.alt} (+${hidden} more)` : undefined}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              onError={() => setFailed((prev) => new Set(prev).add(item.src))}
            />
            {more && <span className="collage-more display" aria-hidden="true">+{hidden}</span>}
          </button>
        )
      })}
    </div>
  )
}

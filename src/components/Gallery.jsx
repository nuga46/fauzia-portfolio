import { useState } from 'react'
import { asset } from '../lib.js'
import { useLightbox } from './Lightbox.jsx'

// Renders a photo collage. Images whose files are missing are dropped; if none load, nothing renders.
export default function Gallery({ images = [], className = '' }) {
  const [failed, setFailed] = useState(() => new Set())
  const openLightbox = useLightbox()

  const items = images
    .map(([file, alt]) => ({ src: asset(file), alt }))
    .filter((item) => !failed.has(item.src))

  if (items.length === 0) return null

  return (
    <div className={`collage collage-${Math.min(items.length, 4)} ${className}`}>
      {items.map((item, i) => (
        <button key={item.src} type="button" className="collage-item" onClick={() => openLightbox(items, i)}>
          <img
            src={item.src}
            alt={item.alt}
            onError={() => setFailed((prev) => new Set(prev).add(item.src))}
          />
        </button>
      ))}
    </div>
  )
}

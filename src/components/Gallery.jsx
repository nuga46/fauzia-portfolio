import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { asset } from '../lib.js'
import { layoutMosaic } from '../mosaic.js'
import sizes from '../image-sizes.json'
import { useLightbox } from './Lightbox.jsx'

// How many tiles the "screens" layout shows (1 large + 4 thumbnails). Extra images stay in the lightbox.
const SCREENS_VISIBLE = 5
// Most photos the mosaic places; the rest open from the "+N" tile in the lightbox.
const MOSAIC_VISIBLE = 6
const GAP = 10

// Renders a photo collage. Images whose files are missing are dropped; if none load, nothing renders.
// An image entry is [file, alt] or [file, alt, 'doc'].
// Default layout is a mosaic sized from each photo's real aspect ratio (from src/image-sizes.json),
// so photos are never cropped. variant="screens" is for same-size app screenshots: one large
// image on top and a row of thumbnails. `compact` makes a smaller mosaic.
export default function Gallery({ images = [], className = '', variant, compact = false }) {
  const [failed, setFailed] = useState(() => new Set())
  const [measured, setMeasured] = useState({})
  const openLightbox = useLightbox()

  const items = images
    .map(([file, alt, kind]) => ({ file, src: asset(file), alt, doc: kind === 'doc' }))
    .filter((item) => !failed.has(item.src))

  if (items.length === 0) return null

  const onError = (src) => setFailed((prev) => new Set(prev).add(src))

  if (variant === 'screens') {
    const visible = items.slice(0, SCREENS_VISIBLE)
    return (
      <div className={`collage collage-screens ${className}`}>
        {visible.map((item, i) => (
          <Tile key={item.src} item={item} more={moreCount(items, visible, i)}
            onOpen={() => openLightbox(items, i)} onError={onError} />
        ))}
      </div>
    )
  }

  const visible = items.slice(0, MOSAIC_VISIBLE)
  const ratios = visible.map((item) => {
    const size = measured[item.file] || sizes[item.file]
    return size ? size[0] / size[1] : 4 / 3
  })

  return (
    <Mosaic className={className} ratios={ratios} compact={compact}>
      {(tiles) =>
        visible.map((item, i) => (
          <Tile key={item.src} item={item} style={tiles?.[i]} more={moreCount(items, visible, i)}
            onOpen={() => openLightbox(items, i)} onError={onError}
            onLoad={(img) => {
              if (!sizes[item.file] && !measured[item.file]) {
                setMeasured((prev) => ({ ...prev, [item.file]: [img.naturalWidth, img.naturalHeight] }))
              }
            }} />
        ))
      }
    </Mosaic>
  )
}

function moreCount(items, visible, i) {
  const hidden = items.length - visible.length
  return hidden > 0 && i === visible.length - 1 ? hidden : 0
}

function Mosaic({ className, ratios, compact, children }) {
  const ref = useRef(null)
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    const update = () => setWidth(Math.round(el.clientWidth))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const key = ratios.map((r) => r.toFixed(3)).join(',')
  const layout = useMemo(
    () => (width > 0 ? layoutMosaic(ratios, width, { gap: GAP, compact }) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, width, compact],
  )

  // Center the mosaic when it is narrower than the column (e.g. a single tall photo).
  const offset = layout ? (width - layout.width) / 2 : 0
  const tiles = layout?.tiles.map((t) => ({
    left: `${t.x + offset}px`, top: `${t.y}px`, width: `${t.w}px`, height: `${t.h}px`,
  }))

  return (
    <div ref={ref} className={`collage collage-mosaic ${className}`}
      style={{ height: layout ? `${layout.height}px` : undefined }}>
      {children(tiles)}
    </div>
  )
}

function Tile({ item, style, more, onOpen, onError, onLoad }) {
  return (
    <button
      type="button"
      className={`collage-item ${item.doc ? 'is-doc' : ''}`}
      style={style}
      onClick={onOpen}
      aria-label={more ? `${item.alt} (+${more} more)` : undefined}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        onLoad={onLoad ? (e) => onLoad(e.currentTarget) : undefined}
        onError={() => onError(item.src)}
      />
      {more > 0 && <span className="collage-more display" aria-hidden="true">+{more}</span>}
    </button>
  )
}

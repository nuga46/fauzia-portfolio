import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const LightboxContext = createContext(() => {})

export const useLightbox = () => useContext(LightboxContext)

export function LightboxProvider({ children }) {
  const [state, setState] = useState(null) // { items: [{src, alt}], index }

  const open = useCallback((items, index) => setState({ items, index }), [])
  const close = useCallback(() => setState(null), [])
  const step = useCallback(
    (dir) => setState((s) => s && { ...s, index: (s.index + dir + s.items.length) % s.items.length }),
    [],
  )

  useEffect(() => {
    if (!state) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [state, close, step])

  const current = state?.items[state.index]
  const many = state?.items.length > 1

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            />
            {current.alt && <p className="lightbox-caption">{current.alt}</p>}
            <button className="lightbox-btn lightbox-close" aria-label="Close" onClick={close}>×</button>
            {many && (
              <>
                <button className="lightbox-btn lightbox-prev" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); step(-1) }}>‹</button>
                <button className="lightbox-btn lightbox-next" aria-label="Next image" onClick={(e) => { e.stopPropagation(); step(1) }}>›</button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  )
}

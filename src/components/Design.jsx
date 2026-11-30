import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { designWorks } from '../data.js'
import { asset } from '../lib.js'
import { useLightbox } from './Lightbox.jsx'
import { SectionTitle } from './ui.jsx'

const filters = [
  ['all', 'All'],
  ['web', 'Web Visual Design'],
  ['graphic', 'Graphic Design'],
]

export default function Design() {
  const [filter, setFilter] = useState('all')
  const [failed, setFailed] = useState(() => new Set())
  const openLightbox = useLightbox()

  const shown = designWorks.filter((w) => filter === 'all' || w.type === filter)
  const viewable = shown.filter((w) => !failed.has(w.file))

  const open = (work) => {
    const items = viewable.map((w) => ({ src: asset(w.file), alt: `${w.title} – ${w.desc}` }))
    openLightbox(items, viewable.indexOf(work))
  }

  return (
    <section className="section section-dark" id="works">
      <div className="container">
        <div className="works-head">
          <SectionTitle dark="Creative" gold="Works" script="web & graphic design" />
          <div className="tabs" role="tablist" aria-label="Filter design works">
            {filters.map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={filter === key}
                className={filter === key ? 'is-active' : ''}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="works-grid">
          <AnimatePresence mode="popLayout">
            {shown.map((w) => {
              const missing = failed.has(w.file)
              return (
                <motion.figure
                  layout
                  key={w.file}
                  className={`work work-${w.type} ${missing ? 'is-missing' : ''}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                >
                  <button type="button" className="work-thumb" onClick={() => !missing && open(w)} disabled={missing}>
                    {missing ? (
                      <span className="work-placeholder display" aria-hidden="true">{w.title}</span>
                    ) : (
                      <img
                        src={asset(w.file)}
                        alt={w.title}
                        loading="lazy"
                        onError={() => setFailed((prev) => new Set(prev).add(w.file))}
                      />
                    )}
                  </button>
                  <figcaption>
                    <span className="mono">{w.type === 'web' ? 'Web' : 'Graphic'}</span>
                    <h3>{w.title}</h3>
                    <p>{w.desc}</p>
                  </figcaption>
                </motion.figure>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

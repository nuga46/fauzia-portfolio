import { useState } from 'react'
import { motion } from 'motion/react'
import { profile } from '../data.js'
import { asset, waUrl } from '../lib.js'
import { ArrowIcon, WhatsAppIcon } from './ui.jsx'

const ease = [0.22, 1, 0.36, 1]
const rise = (delay) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
})

function Portrait() {
  const [missing, setMissing] = useState(false)
  return (
    <div className={`portrait ${missing ? 'is-missing' : ''}`}>
      {!missing && <img src={asset(profile.photo)} alt={profile.fullName} onError={() => setMissing(true)} />}
      {missing && (
        <div className="portrait-fallback" aria-hidden="true">
          <span className="display">FT</span>
          <span className="script">{profile.firstName}</span>
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <motion.div
          className="hero-photo"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease }}
        >
          <Portrait />
          <span className="hero-photo-tag mono">{profile.location}</span>
        </motion.div>

        <div className="hero-copy">
          <h1 className="hero-title">
            <motion.span className="hero-hello" {...rise(0.15)}>Hello!</motion.span>
            <motion.span className="hero-im" {...rise(0.3)}>
              I&apos;m <span className="script gold">{profile.firstName}</span>
            </motion.span>
          </h1>
          <motion.div className="rule" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, ease, delay: 0.5 }} />

          <motion.p className="hero-role" {...rise(0.55)}>
            {profile.fullName} <span>·</span> {profile.role}
          </motion.p>
          <motion.ul className="hero-focus" {...rise(0.62)}>
            {profile.focus.map((f) => <li key={f}>{f}</li>)}
          </motion.ul>
          <motion.p className="hero-intro" {...rise(0.7)}>{profile.intro}</motion.p>

          <motion.div className="hero-cta" {...rise(0.8)}>
            <a className="btn btn-dark" href={waUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon width="18" height="18" /> Chat on WhatsApp
            </a>
            <a className="btn btn-outline" href={profile.certificatesUrl} target="_blank" rel="noopener noreferrer">
              View Certificates <ArrowIcon width="16" height="16" />
            </a>
          </motion.div>

          <motion.dl className="hero-stats" {...rise(0.9)}>
            {profile.stats.map((s) => (
              <div key={s.label}>
                <dt className="display">{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
      <a href="#about" className="scroll-cue mono" aria-label="Scroll to About">
        scroll <span />
      </a>
    </section>
  )
}

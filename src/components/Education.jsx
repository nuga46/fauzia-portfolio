import { useState } from 'react'
import { education } from '../data.js'
import { asset } from '../lib.js'
import { Reveal, SectionTitle } from './ui.jsx'

function Logo({ logo }) {
  const [missing, setMissing] = useState(false)
  if (!logo || missing) return null
  const [file, alt] = logo
  return <img className="edu-logo" src={asset(file)} alt={alt} loading="lazy" onError={() => setMissing(true)} />
}

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container edu-wrap">
        <SectionTitle dark="My" gold="Education" />
        <ol className="edu-timeline">
          {education.map((e, i) => (
            <Reveal as="li" key={e.school} delay={i * 0.1}>
              <span className="edu-dot" aria-hidden="true" />
              <div className="edu-card">
                <h3 className="mono">{e.school}</h3>
                <p>{e.detail}</p>
                <p className="edu-note">{e.note}</p>
                <p className="mono edu-period">{e.period}</p>
                <Logo logo={e.logo} />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

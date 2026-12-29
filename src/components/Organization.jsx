import { organizations } from '../data.js'
import Gallery from './Gallery.jsx'
import { Reveal, SectionTitle } from './ui.jsx'

export default function Organization() {
  return (
    <section className="section section-alt" id="organization">
      <div className="container">
        <SectionTitle dark="Organization" gold="& Volunteering" />
        <div className="org-grid">
          {organizations.map((o, i) => (
            <Reveal as="article" className="org-card paper taped" key={o.role + o.org} delay={(i % 3) * 0.08}>
              <p className="mono org-period">{o.period}</p>
              <h3 className="display">{o.role}</h3>
              <p className="org-name">{o.org}</p>
              <ul className="points">{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <Gallery images={o.images} className="collage-sm" compact />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

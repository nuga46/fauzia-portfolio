import { certifications, profile } from '../data.js'
import { ArrowIcon, Reveal, SectionTitle } from './ui.jsx'

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <div className="cert-head">
          <SectionTitle dark="Certifications" gold="& Licenses" />
          <Reveal>
            <a className="btn btn-dark" href={profile.certificatesUrl} target="_blank" rel="noopener noreferrer">
              Open all certificates on Google Drive <ArrowIcon width="16" height="16" />
            </a>
          </Reveal>
        </div>
        <ol className="cert-list">
          {certifications.map(([name, issuer, year], i) => (
            <Reveal as="li" key={name + issuer} delay={(i % 2) * 0.05}>
              <span className="cert-num mono">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="cert-name">{name}</p>
                <p className="cert-issuer">{issuer} · {year}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

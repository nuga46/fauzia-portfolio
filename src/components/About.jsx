import { award, profile } from '../data.js'
import { Reveal, SectionTitle } from './ui.jsx'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="about-side">
          <SectionTitle dark="About" gold="Me" script="a little story" />
          <Reveal className="about-info" delay={0.1}>
            <dl>
              <div><dt className="mono">Location</dt><dd>{profile.location}</dd></div>
              <div><dt className="mono">Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
              <div>
                <dt className="mono">LinkedIn</dt>
                <dd><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedinHandle}</a></dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="about-text">
          {profile.about.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 0.08} className={i === 0 ? 'lead' : ''}>{p}</Reveal>
          ))}
          <Reveal className="award-card" delay={0.2}>
            <span className="award-icon" aria-hidden="true">★</span>
            <div>
              <p className="mono award-meta">Award · {award.period}</p>
              <h3>{award.title}</h3>
              <p className="award-org">{award.org}</p>
              <ul>{award.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

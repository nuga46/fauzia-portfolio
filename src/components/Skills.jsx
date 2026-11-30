import { skills } from '../data.js'
import { Chips, Reveal, SectionTitle } from './ui.jsx'

export default function Skills() {
  return (
    <section className="section section-photo" id="skills">
      <div className="container">
        <SectionTitle gold="Personal Skills" align="center" />
        <div className="skills-grid">
          <Reveal className="paper taped skill-card">
            <h3 className="display">Hard Skills</h3>
            <ul className="bullet-list">{skills.hard.map((s) => <li key={s}>{s}</li>)}</ul>
          </Reveal>
          <Reveal className="paper taped skill-card" delay={0.1}>
            <h3 className="display">Soft Skills</h3>
            <ul className="bullet-list">{skills.soft.map((s) => <li key={s}>{s}</li>)}</ul>
          </Reveal>
          <Reveal className="paper taped skill-card" delay={0.2}>
            <h3 className="display">Tools</h3>
            {skills.tools.map((t) => (
              <div className="tool-group" key={t.group}>
                <p className="mono">{t.group}</p>
                <Chips items={t.items} />
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

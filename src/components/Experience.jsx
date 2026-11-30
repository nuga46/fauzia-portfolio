import { experiences } from '../data.js'
import Gallery from './Gallery.jsx'
import { Reveal, SectionTitle } from './ui.jsx'

export function Points({ points }) {
  return (
    <ul className="points">
      {points.map((p) => {
        const [label, text] = Array.isArray(p) ? p : [null, p]
        return (
          <li key={text}>
            {label && <strong>{label}: </strong>}
            {text}
          </li>
        )
      })}
    </ul>
  )
}

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <SectionTitle dark="Work" gold="Experiences" script="where I've grown" />
        <div className="exp-list">
          {experiences.map((exp, i) => (
            <Reveal as="article" className="exp" key={exp.org}>
              <div className="exp-body">
                <span className="exp-index display">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="exp-org display">{exp.org}</h3>
                {exp.unit && <p className="exp-unit">{exp.unit}</p>}
                <p className="exp-role display">{exp.role}</p>
                <p className="exp-meta mono">{exp.location} · {exp.period}</p>
                <div className="rule" />
                <Points points={exp.points} />
              </div>
              <Gallery images={exp.images} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

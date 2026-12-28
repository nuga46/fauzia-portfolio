import { projects } from '../data.js'
import Gallery from './Gallery.jsx'
import { Points } from './Experience.jsx'
import { Chips, Reveal, SectionTitle } from './ui.jsx'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionTitle dark="Technical" gold="Projects" script="& research" />
        <div className="project-list">
          {projects.map((p) => (
            <Reveal as="article" className="project paper" key={p.title}>
              <div className="project-body">
                <p className="project-tag mono">{p.tag}</p>
                <h3 className="project-title display">{p.title}</h3>
                <p className="exp-meta mono">{p.period}</p>
                {p.highlight && (
                  <div className="project-highlight">
                    <span className="display">{p.highlight.value}</span>
                    <span>{p.highlight.label}</span>
                  </div>
                )}
                {p.description?.map((d) => <p className="project-desc" key={d}>{d}</p>)}
                {p.points && <Points points={p.points} />}
                <Chips items={p.tech} variant="dark" />
              </div>
              <Gallery images={p.images} variant={p.gallery} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

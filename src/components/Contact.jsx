import { profile } from '../data.js'
import { waUrl } from '../lib.js'
import { ArrowIcon, Reveal, WhatsAppIcon } from './ui.jsx'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <Reveal className="contact-inner">
          <p className="script gold contact-script">let&apos;s talk</p>
          <h2 className="display contact-title">Let&apos;s Work <span className="gold">Together</span></h2>
          <p className="contact-text">
            Open to full-time roles, internships, and collaborations in Machine Learning, Data Analysis, and UI/UX Design.
          </p>
          <div className="contact-actions">
            <a className="btn btn-gold" href={waUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon width="18" height="18" /> WhatsApp
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Email <ArrowIcon width="16" height="16" /></a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowIcon width="16" height="16" />
            </a>
          </div>
        </Reveal>
        <footer className="footer mono">
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
          <a href="#home">Back to top ↑</a>
        </footer>
      </div>
    </section>
  )
}

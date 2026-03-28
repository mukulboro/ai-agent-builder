import { useState, useEffect, useCallback } from 'react'
import { FaMapMarkerAlt, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'

// ── Types ─────────────────────────────────────────────────────────────────────
interface CVSkill       { label: string; category: string }
interface CVExperience  { role: string; company: string; period: string; bullets: string[] }
interface CVData {
  name: string
  title: string
  tagline: string
  location: string
  email: string
  github: string
  linkedin: string
  summary: string
  skills: CVSkill[]
  experience: CVExperience[]
  education: string
}

// ── Category colour map (matches your existing design tokens) ─────────────────
const CATEGORY_COLORS: Record<string, string> = {
  Frontend: '#f75959',
  Backend:  '#8b5cf6',
  Database:  '#10b981',
  DevOps:   '#f59e0b',
  Tooling:  '#06b6d4',
}

// ── Skill pill ────────────────────────────────────────────────────────────────
function SkillPill({ label, category }: CVSkill) {
  const color = CATEGORY_COLORS[category] ?? '#64748b'
  return (
    <span
      className="cv-pill"
      style={{ '--pill-color': color } as React.CSSProperties}
    >
      <span className="cv-pill__dot" />
      {label}
    </span>
  )
}

// ── Main modal ────────────────────────────────────────────────────────────────
interface CVModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CVModal({ isOpen, onClose }: CVModalProps) {
  const [cv, setCv]         = useState<CVData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState<string | null>(null)

  // Fetch cv.json once when the modal first opens
  const fetchCV = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/cv.json')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json: CVData = await res.json()
      setCv(json)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load CV data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (isOpen && !cv && !loading) fetchCV()
  }, [isOpen, cv, loading, fetchCV])

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (isOpen) document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="cv-overlay" onClick={onClose}>
      <div className="cv-modal" onClick={e => e.stopPropagation()}>

        {/* ── Top-right controls ── */}
        <div className="cv-modal__controls">
          {/* View Full CV → opens the PDF in a new tab */}
          <a
            className="btn btn--ghost btn--sm"
            href="/Md. Shakib Shahariar Junayed.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* External-link icon */}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            View Full CV
          </a>

          {/* Close */}
          <button
            className="cv-modal__close"
            onClick={onClose}
            aria-label="Close CV"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* ── Loading ── */}
        {loading && (
          <div className="cv-modal__loader">
            <span className="spinner" />
          </div>
        )}

        {/* ── Error ── */}
        {error && (
          <div className="cv-modal__error">
            <p>Could not load CV: {error}</p>
            <button className="btn btn--ghost btn--sm" onClick={fetchCV}>Retry</button>
          </div>
        )}

        {/* ── Content ── */}
        {cv && (
          <>
            {/* Hero */}
            <div className="cv-hero">
              <div className="cv-hero__avatar">
                {cv.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <div className="cv-hero__text">
                <h2 className="cv-hero__name">{cv.name}</h2>
                <p className="cv-hero__title">{cv.title}</p>
                <p className="cv-hero__tagline">"{cv.tagline}"</p>
              </div>
            </div>

            {/* Contact strip */}
            <div className="cv-contacts">
              {[
                { icon: <FaMapMarkerAlt />, val: cv.location },
                { icon: <FaEnvelope />,     val: cv.email    },
                { icon: <FaGithub />,       val: cv.github   },
                { icon: <FaLinkedin />,     val: cv.linkedin },
                ].map(c => (
                    <span key={c.val} className="cv-contact-item">
                        <span className="cv-contact-item__icon">{c.icon}</span>
                        <span>{c.val}</span>
                    </span>
                ))}
            </div>

            {/* Body */}
            <div className="cv-body">

              {/* Left column */}
              <div className="cv-col">

                <section className="cv-section">
                  <h3 className="cv-section__title">About</h3>
                  <p className="cv-section__text">{cv.summary}</p>
                </section>

                <section className="cv-section">
                  <h3 className="cv-section__title">Skills</h3>
                  <div className="cv-pills">
                    {cv.skills.map(s => (
                      <SkillPill key={s.label} label={s.label} category={s.category} />
                    ))}
                  </div>
                </section>

                <section className="cv-section">
                  <h3 className="cv-section__title">Education</h3>
                  <p className="cv-section__text">{cv.education}</p>
                </section>

              </div>

              {/* Right column */}
              <div className="cv-col">
                <section className="cv-section">
                  <h3 className="cv-section__title">Experience</h3>
                  {cv.experience.map((job, i) => (
                    <div key={i} className="cv-job">
                      <div className="cv-job__head">
                        <div>
                          <p className="cv-job__role">{job.role}</p>
                          <p className="cv-job__company">{job.company}</p>
                        </div>
                        <span className="cv-job__period">{job.period}</span>
                      </div>
                      <ul className="cv-job__bullets">
                        {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </section>
              </div>

            </div>
          </>
        )}
      </div>
    </div>
  )
}
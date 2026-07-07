import { useEffect, useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { workflowSteps } from '../data/content.js'
import Reveal from './Reveal.jsx'

const railLabels = ['Collect', 'Enrich', 'Qualify', 'Sequence', 'Automate', 'Publish', 'Scale', 'Inbox', 'Team', 'Measure']

export default function Workflow() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.step)
            setActive(idx)
          }
        })
      },
      { threshold: 0.5, rootMargin: '-20% 0px -20% 0px' }
    )
    stepRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="workflow" id="workflow">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">The Linkziy Workflow</span>
          <h2>Cold lead to closed deal, all in one place.</h2>
          <p>Every step runs in one workspace. Scroll through the full operating system, from cold lead to pipeline revenue.</p>
        </Reveal>
        <div className="wf-layout">
          <div className="wf-rail">
            <div className="wf-rail-track">
              <div className="wf-rail-line"></div>
              <div className="wf-rail-fill" style={{ height: `${((active + 1) / workflowSteps.length) * 100}%` }}></div>
              {railLabels.map((label, i) => (
                <div className={`wf-rail-item ${active === i ? 'active' : ''}`} key={label}>
                  {String(i + 1).padStart(2, '0')} · {label}
                </div>
              ))}
            </div>
          </div>
          <div className="wf-steps">
            {workflowSteps.map((step, i) => (
              <div
                className={`wf-step ${active === i ? 'active' : ''}`}
                key={step.title}
                data-step={i}
                ref={(el) => (stepRefs.current[i] = el)}
              >
                <div className="wf-num">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <span className="wf-cat">{step.cat}</span>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                  <div className="wf-tags">{step.tags.map((t) => <span className="tag-chip" key={t}>{t}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Reveal className="wf-note">
          <CheckCircle2 size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: -2, color: 'var(--accent)' }} />
          Every step above runs in the same dashboard, with the same AI, on the same data. <b>No exports. No glue code. No lost context.</b>
        </Reveal>
      </div>
    </section>
  )
}

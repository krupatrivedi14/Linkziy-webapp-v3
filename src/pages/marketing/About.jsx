import { Link } from 'react-router-dom'
import { ArrowRight, Target, Users, Rocket, Handshake } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import '../../styles/marketing.css'

const values = [
  { icon: Target, t: 'Outcomes over vanity', d: 'We measure Linkziy by pipeline and revenue our customers can point to, not messages sent.' },
  { icon: Users, t: 'Built by operators', d: 'Every feature starts from someone on the team running their own LinkedIn outbound or content.' },
  { icon: Rocket, t: 'Ship fast, ship safe', d: 'Weekly releases, but nothing that risks a customer\'s LinkedIn account. Safety is non-negotiable.' },
]

const careers = [
  { role: 'Senior Frontend Engineer', team: 'Product · Remote' },
  { role: 'AI/ML Engineer, Personalization', team: 'AI · Remote' },
  { role: 'Growth Marketer', team: 'Marketing · Remote' },
  { role: 'Customer Success Manager', team: 'CS · Remote' },
]

const partners = [
  { t: 'Technology Partners', d: 'Enrichment providers, proxy infrastructure, and calendar/CRM integrations that power the platform underneath.' },
  { t: 'Affiliate Program', d: '30% recurring commission for creators and consultants who refer Linkziy to their audience.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow"><span className="dot"></span> Company</span>
            <h1>We think LinkedIn is the most underused revenue channel in B2B.</h1>
            <p>Linkziy started because the founders were duct-taping a scheduler, an outreach tool, and a spreadsheet together — and got tired of it.</p>
          </Reveal>
        </div>
      </section>

      <section className="problem" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Stagger className="problem-cards" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
            {values.map(v => (
              <StaggerItem className="card" style={{ padding: 26 }} key={v.t}>
                <v.icon size={22} color="var(--accent)" style={{ marginBottom: 16 }} />
                <h4 style={{ fontSize: 16, marginBottom: 8 }}>{v.t}</h4>
                <p style={{ fontSize: 13.5, color: 'var(--text-dim)', lineHeight: 1.6 }}>{v.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="datacol" id="careers" style={{ scrollMarginTop: 90, paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Careers</span>
            <h2>Open roles, remote-friendly.</h2>
            <p>Small team, high leverage. We hire people who want to own outcomes, not tickets.</p>
          </Reveal>
          <Stagger style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {careers.map(c => (
              <StaggerItem key={c.role} className="card card-hover" style={{ padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div><div style={{ fontWeight: 600, fontSize: 15 }}>{c.role}</div><div style={{ fontSize: 12.5, color: 'var(--text-dim)', marginTop: 3 }}>{c.team}</div></div>
                <Link className="btn btn-ghost btn-sm" to="/contact">Apply <ArrowRight size={13} /></Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="datacol" id="partners" style={{ scrollMarginTop: 90, paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow"><Handshake size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: -1 }} />Partners</span>
            <h2>Affiliate & technology partners.</h2>
          </Reveal>
          <Stagger className="dc-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {partners.map(p => (
              <StaggerItem className="dc-card" key={p.t}><h3>{p.t}</h3><p>{p.d}</p><Link className="btn btn-ghost btn-sm" to="/contact">Get in touch</Link></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="final-cta" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="fc-inner">
            <h2>Come build the LinkedIn Growth OS with us.</h2>
            <p>Or just start using it — either way, we'd love to hear from you.</p>
            <div className="fc-ctas">
              <Link className="btn btn-primary" to="/signup">Start Free Trial <ArrowRight className="btn-arrow" size={14} /></Link>
              <Link className="btn btn-ghost" to="/contact">Contact us</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

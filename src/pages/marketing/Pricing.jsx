import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import Faq from '../../components/Faq.jsx'
import { pricingTiers, faqs } from '../../data/content.js'
import '../../styles/marketing.css'

export default function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <>
      <section className="page-hero" style={{ textAlign: 'center' }}>
        <div className="wrap">
          <Reveal>
            <span className="eyebrow" style={{ margin: '0 auto 16px' }}><span className="dot"></span> Pricing</span>
            <h1 style={{ margin: '0 auto' }}>One platform. Two engines. Three plans.</h1>
            <p style={{ margin: '18px auto 0' }}>14-day free trial. No credit card. Cancel anytime.</p>
          </Reveal>
        </div>
      </section>

      <section className="pricing" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <Reveal className="price-toggle">
            <button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button>
            <button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>Annual <span className="save">Save 20%</span></button>
          </Reveal>
          <Stagger className="price-grid">
            {pricingTiers.map((tier) => (
              <StaggerItem className={`price-card ${tier.popular ? 'pop' : ''}`} key={tier.name}>
                {tier.popular && <span className="price-pop-tag">Most Popular</span>}
                <h3>{tier.name}</h3><p>{tier.desc}</p>
                <div className="price-amt">${annual ? tier.annual : tier.monthly}<span>/month{annual ? ', billed annually' : ''}</span></div>
                <Link className={`btn ${tier.popular ? 'btn-primary' : 'btn-ghost'} btn-block`} to="/signup">Start Free Trial</Link>
                <ul className="price-features">{tier.features.map(f => <li key={f}>✓ {f}</li>)}</ul>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal as="p" style={{ textAlign: 'center', marginTop: 28, color: 'var(--text-dim)', fontSize: 13.5 }}>
            Every plan: 99.9% uptime · cancel anytime · dedicated proxy per account
          </Reveal>
        </div>
      </section>

      <section className="enterprise">
        <div className="wrap">
          <Reveal className="ent-card">
            <div>
              <span className="eyebrow">Enterprise & Agencies</span>
              <h2 style={{ marginTop: 14 }}>Scaling LinkedIn as a team or agency?</h2>
              <p>Run multiple LinkedIn accounts as one. White-label reports for clients. Dedicated success manager. SSO and SLA.</p>
              <ul className="ent-features">
                {['Per-client workspaces', 'White-label reports', 'Multi-account routing', 'SSO (Okta, Google, Azure)', 'Dedicated CSM', 'Custom usage limits', 'Priority migrations', 'Volume discounts'].map(f => <li key={f}>✓ {f}</li>)}
              </ul>
              <div className="ent-ctas">
                <Link className="btn btn-primary" to="/contact">Book a strategy call</Link>
              </div>
            </div>
            <div className="ent-quote">
              <p>"The multi-account routing is the killer feature. We run 18 client accounts as if they were one."</p>
              <div className="t-person"><div className="avatar t-avatar" style={{ width: 38, height: 38 }}>ML</div><div><div className="t-name">Marcus L.</div><div className="t-role">Northstar Agency</div></div></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="faq">
        <div className="wrap">
          <Reveal className="section-head"><span className="eyebrow">Pricing FAQs</span><h2>Questions, honestly answered.</h2></Reveal>
          <Faq items={faqs} />
        </div>
      </section>

      <section className="final-cta" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="fc-inner">
            <h2>Your LinkedIn Growth OS is waiting.</h2>
            <p>Connect your LinkedIn in 60 seconds and start getting leads.</p>
            <div className="fc-ctas">
              <Link className="btn btn-primary" to="/signup">Start Free Trial <ArrowRight className="btn-arrow" size={14} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

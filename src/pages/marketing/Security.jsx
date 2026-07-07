import { Link } from 'react-router-dom'
import { ShieldCheck, ArrowRight, Lock, Server, UserCheck, FileCheck } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import '../../styles/marketing.css'

const pillars = [
  { icon: Lock, t: 'Dedicated Proxies', d: 'Every LinkedIn account routes through its own dedicated residential proxy, never shared across customers.' },
  { icon: Server, t: 'Isolated Sessions', d: 'Each account runs in its own isolated browser session — no shared fingerprints, no cross-contamination.' },
  { icon: UserCheck, t: 'Account Warm-up', d: 'New and reconnected accounts ramp activity gradually, matching patterns LinkedIn already trusts.' },
  { icon: FileCheck, t: 'Continuous Monitoring', d: 'Account health is monitored in real time, with automatic throttling if any risk signal appears.' },
]

export default function Security() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow"><span className="dot"></span> Security</span>
            <h1>Built for safety. Respected by LinkedIn.</h1>
            <p>12M+ actions shipped, zero account suspensions reported. Here's exactly how we keep it that way.</p>
          </Reveal>
        </div>
      </section>

      <section className="problem" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Stagger className="problem-cards">
            {pillars.map(p => (
              <StaggerItem className="card" style={{ padding: 22 }} key={p.t}>
                <p.icon size={20} color="var(--accent)" style={{ marginBottom: 14 }} />
                <h4 style={{ fontSize: 14.5, marginBottom: 8 }}>{p.t}</h4>
                <p style={{ fontSize: 12.5, color: 'var(--text-dim)', lineHeight: 1.55 }}>{p.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="trust" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <Reveal className="trust-inner">
            <div className="trust-top">
              <div><span className="eyebrow">Compliance</span><h2 style={{ marginTop: 14, fontSize: 'clamp(24px,3vw,34px)' }}>GDPR and SOC 2 Type II certified.</h2></div>
              <p>Data processing agreements, EU data residency options, and annual third-party audits. Full documentation available on request for enterprise procurement.</p>
            </div>
            <div className="badges">
              {['GDPR Compliant', 'SOC 2 Type II', 'Dedicated Proxies', 'Account Warm-up', 'Isolated Sessions'].map((b) => (
                <div className="badge" key={b}><ShieldCheck size={22} color="#16C98D" style={{ margin: '0 auto 8px' }} /><div className="n">{b}</div><div className="v">✓ VERIFIED</div></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="final-cta" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="fc-inner">
            <h2>Questions for your security team?</h2>
            <p>We're happy to walk through our architecture with whoever needs to sign off.</p>
            <div className="fc-ctas">
              <Link className="btn btn-primary" to="/contact">Talk to us <ArrowRight className="btn-arrow" size={14} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

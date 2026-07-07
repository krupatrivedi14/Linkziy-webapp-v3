import { useState } from 'react'
import { Mail, MessageCircle, CalendarClock, CheckCircle2 } from 'lucide-react'
import Reveal from '../../components/Reveal.jsx'
import '../../styles/marketing.css'

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow"><span className="dot"></span> Contact</span>
            <h1>Talk to the team, or book straight into a calendar.</h1>
            <p>Sales, support, partnerships — we reply in under an hour during business days.</p>
          </Reveal>
        </div>
      </section>

      <section className="datacol" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          <Reveal className="card" style={{ padding: 36 }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <CheckCircle2 size={36} color="var(--accent)" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ fontSize: 20, marginBottom: 8 }}>Message sent.</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Someone from the team will reply within the hour.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-field"><label>Name</label><input type="text" placeholder="Jane Doe" required /></div>
                <div className="form-field"><label>Work email</label><input type="email" placeholder="you@company.com" required /></div>
                <div className="form-field"><label>What can we help with?</label>
                  <select defaultValue="">
                    <option value="" disabled>Choose one</option>
                    <option>Sales — Scale / Enterprise</option>
                    <option>Support</option>
                    <option>Partnerships</option>
                    <option>Press</option>
                  </select>
                </div>
                <div className="form-field"><label>Message</label><textarea rows={4} placeholder="Tell us a bit about your team and goals" required></textarea></div>
                <button className="btn btn-primary btn-block" type="submit">Send message</button>
              </form>
            )}
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Reveal delay={0.05} className="card card-hover" style={{ padding: 26, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <CalendarClock size={20} color="var(--accent)" />
              <div><h4 style={{ fontSize: 15.5, marginBottom: 6 }}>Book a strategy call</h4><p style={{ fontSize: 13, color: 'var(--text-dim)' }}>30 minutes with our team to map Linkziy to your workflow — for agencies and Scale plan prospects.</p></div>
            </Reveal>
            <Reveal delay={0.1} className="card card-hover" style={{ padding: 26, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <MessageCircle size={20} color="var(--accent)" />
              <div><h4 style={{ fontSize: 15.5, marginBottom: 6 }}>Live chat support</h4><p style={{ fontSize: 13, color: 'var(--text-dim)' }}>In-app chat for existing customers, typically answered in minutes.</p></div>
            </Reveal>
            <Reveal delay={0.15} className="card card-hover" style={{ padding: 26, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <Mail size={20} color="var(--accent)" />
              <div><h4 style={{ fontSize: 15.5, marginBottom: 6 }}>Email</h4><p style={{ fontSize: 13, color: 'var(--text-dim)' }}>hello@linkziy.com — for anything that doesn't fit the categories above.</p></div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

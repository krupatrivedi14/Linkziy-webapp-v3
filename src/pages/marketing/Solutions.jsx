import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import '../../styles/marketing.css'

const roles = {
  founders: {
    label: 'For Founders', stat: '$1.4M pipeline / quarter',
    headline: 'Build pipeline before you hire an SDR.',
    body: 'Run inbound content and outbound prospecting yourself, from one dashboard. Most founders replace 3–4 tools and get their first meetings within a week.',
    points: ['AI writes outreach in your own voice, from your own posts', 'One workspace instead of a scheduler + outreach tool + CRM', 'See real pipeline attribution, not vanity metrics'],
    quote: { text: 'We went from 12% to 42% reply rate in our first month.', name: 'Sarah Holt', role: 'Founder · B2B SaaS' },
  },
  sales: {
    label: 'For Sales Teams', stat: '+312% inbound replies',
    headline: 'Hit quota without LinkedIn fatigue.',
    body: 'Give every rep a fully enriched, AI-scored queue and sequences that don\'t read like templates. Replace six disconnected tools with one predictable pipeline.',
    points: ['ICP scoring routes hot leads to the top automatically', 'Unified inbox so no reply sits unanswered for days', 'Team workspace with per-rep visibility and roll-up reporting'],
    quote: { text: 'Our SDRs stopped fighting five different tabs and started booking meetings.', name: 'Priya Shah', role: 'Recruiter, Calendly' },
  },
  agencies: {
    label: 'For Agencies', stat: 'Multi-account agency control',
    headline: 'Run every client account like it\'s one system.',
    body: 'Per-client workspaces, multi-account routing, and white-label reports your clients can check without a Slack ping. Built for agencies running LinkedIn at scale.',
    points: ['Dedicated proxy and isolated session per client account', 'White-label PDF + live dashboard reporting', 'Role-based access so juniors only see their clients'],
    quote: { text: 'We run 18 client accounts as if they were one — same dashboard, same inbox.', name: 'Marcus Liu', role: 'Founder · Northstar Agency' },
  },
  recruiters: {
    label: 'For Recruiters', stat: '+40% response rate',
    headline: 'Reach passive candidates who actually reply.',
    body: 'Personalization that reads like it was hand-written, sent at the volume recruiting requires. Warm candidates up before you ever send a connection request.',
    points: ['Lead Warmup engages before connecting, lifting acceptance rates', 'AI sequences reference the candidate\'s actual experience', 'Voice messages for a hand-crafted feel at scale'],
    quote: { text: 'Candidates reply because it doesn\'t read like a bot. That alone changed our funnel.', name: 'Priya Shah', role: 'Recruiter, Calendly' },
  },
  marketers: {
    label: 'For Marketers', stat: '+8.4× reply rate',
    headline: 'Turn LinkedIn followers into qualified meetings.',
    body: 'Inbound content and outbound follow-up in the same funnel — so the audience you build actually turns into pipeline, not just impressions.',
    points: ['Viral Hook Library scored against historical performance', 'Content calendar with AI best-time-to-post', 'Engaged followers can be pulled straight into outbound sequences'],
    quote: { text: 'Our inbound followers tripled and outbound reply rates went with them.', name: 'Sarah Holt', role: 'Founder · B2B SaaS' },
  },
}

const industries = [
  { id: 'saas', t: 'SaaS', d: 'ICP-fit prospecting for B2B SaaS — target by tech stack, funding stage, and hiring signals, then follow up with content that speaks the category\'s language.' },
  { id: 'consulting', t: 'Consulting', d: 'Build authority through content, then convert engaged followers into discovery calls with sequences that reference their actual business.' },
]

export default function Solutions() {
  const [params, setParams] = useSearchParams()
  const activeRole = params.get('role') && roles[params.get('role')] ? params.get('role') : 'founders'
  const activeIndustry = params.get('industry')
  const r = roles[activeRole]

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow"><span className="dot"></span> Solutions</span>
            <h1>Whoever runs LinkedIn as a channel, Linkziy fits the workflow.</h1>
            <p>Same two engines. Different priorities depending on who's driving. Pick a role to see what matters most to you.</p>
          </Reveal>
        </div>
      </section>

      <section className="usecases" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="hero-tabs" style={{ marginBottom: 48, flexWrap: 'wrap' }}>
            {Object.entries(roles).map(([key, val]) => (
              <button key={key} className={`hero-tab ${activeRole === key ? 'active' : ''}`} onClick={() => setParams({ role: key })}>{val.label}</button>
            ))}
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 0.84, 0.44, 1] }}
              style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 50 }}
              className="ent-card-grid"
            >
              <div>
                <span className="tag-chip" style={{ marginBottom: 16, display: 'inline-block' }}>{r.stat}</span>
                <h2 style={{ fontSize: 'clamp(24px,3vw,32px)', marginBottom: 14 }}>{r.headline}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: 15, marginBottom: 24, maxWidth: 560 }}>{r.body}</p>
                <ul className="engine-list" style={{ marginBottom: 28 }}>
                  {r.points.map(p => <li key={p}><CheckCircle2 size={16} color="var(--accent)" />{p}</li>)}
                </ul>
                <Link className="btn btn-primary" to="/signup">Start Free Trial <ArrowRight className="btn-arrow" size={14} /></Link>
              </div>
              <div className="ent-quote" style={{ borderRadius: 26 }}>
                <p style={{ fontSize: 17, fontFamily: 'var(--font-display)', color: 'var(--text)', marginBottom: 20 }}>"{r.quote.text}"</p>
                <div className="t-person">
                  <div className="avatar t-avatar" style={{ width: 38, height: 38 }}>{r.quote.name.split(' ').map(w => w[0]).join('')}</div>
                  <div><div className="t-name">{r.quote.name}</div><div className="t-role">{r.quote.role}</div></div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="datacol">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">By Industry</span>
            <h2>Built with a category's language in mind.</h2>
          </Reveal>
          <Stagger className="dc-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {industries.map(i => (
              <StaggerItem className={`dc-card ${activeIndustry === i.id ? 'rec' : ''}`} key={i.id}>
                {activeIndustry === i.id && <span className="dc-badge">Viewing</span>}
                <h3>{i.t}</h3>
                <p>{i.d}</p>
                <button className="btn btn-ghost btn-sm" onClick={() => setParams({ industry: i.id })}>View focus</button>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="final-cta" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="fc-inner">
            <h2>See it built for {r.label.replace('For ', '')}.</h2>
            <p>Start your 14-day trial or book a walkthrough tailored to your workflow.</p>
            <div className="fc-ctas">
              <Link className="btn btn-primary" to="/signup">Start Free Trial <ArrowRight className="btn-arrow" size={14} /></Link>
              <Link className="btn btn-ghost" to="/contact">Book a demo</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

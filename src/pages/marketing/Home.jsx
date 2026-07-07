import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import DashboardHero from '../../components/DashboardHero.jsx'
import Marquee from '../../components/Marquee.jsx'
import Workflow from '../../components/Workflow.jsx'
import Counter from '../../components/Counter.jsx'
import TestimonialsMarquee from '../../components/TestimonialsMarquee.jsx'
import Faq from '../../components/Faq.jsx'
import { comparisonRows, useCases, faqs, pricingTiers } from '../../data/content.js'
import '../../styles/marketing.css'
import { useState } from 'react'

export default function Home() {
  const [heroTab, setHeroTab] = useState(0)

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Reveal>
              <span className="eyebrow"><span className="dot"></span> LinkedIn Growth Operating System</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1>The Operating System for <span className="hl">LinkedIn Growth.</span></h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="hero-copy">Run inbound content and outbound outreach from one intelligent dashboard. AI throughout, from enrichment to reply, in seconds.</p>
            </Reveal>
            <Reveal delay={0.15} className="hero-ctas">
              <Link className="btn btn-primary" to="/signup">Get Started <ArrowRight className="btn-arrow" size={14} /></Link>
              <Link className="btn btn-ghost" to="/contact">Schedule a Demo</Link>
            </Reveal>
            <Reveal delay={0.2} className="rating">
              <span className="stars">★★★★★</span> <b>4.9</b> from 57 reviews
            </Reveal>
            <Reveal delay={0.25} className="hero-tabs">
              {['Find Leads', 'Sequences', 'Content Creation'].map((t, i) => (
                <button key={t} className={`hero-tab ${heroTab === i ? 'active' : ''}`} onClick={() => setHeroTab(i)}>{t}</button>
              ))}
            </Reveal>
          </div>
          <DashboardHero />
        </div>
      </section>

      <Marquee />

      {/* PROBLEM */}
      <section className="problem">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">The Problem</span>
            <h2>LinkedIn growth is fractured.</h2>
            <p>You're juggling a stack of tools, a wall of tabs, and sequences that quietly break. Pipeline leaks at every seam, and you can't even see where.</p>
          </Reveal>
          <Stagger className="problem-cards">
            {[
              { name: 'Schedulers', body: <><b>Posts live in one tool…</b> Buffer, Hypefury, Typefully — none know your outbound pipeline exists.</>, visual: <div className="mini-dots"><i>Tue</i><i>9:00</i><i>12:00</i></div> },
              { name: 'Outreach', body: <><b>…outreach in another…</b> Expandi, Dripify, Waalaxy. Different login, different limits, different rules.</>, visual: <div className="mini-dots"><i>A1</i><i>A2</i><i>A3</i></div> },
              { name: 'Inboxes', body: <><b>…replies in multiple tabs…</b> LinkedIn message tabs across accounts. No threading, no tagging, no handoff.</>, visual: <div className="mini-bars">{[70, 40, 85, 30, 55].map((h, i) => <i key={i} style={{ height: `${h}%` }}></i>)}</div> },
              { name: 'Analytics', body: <><b>…and metrics nowhere.</b> Spreadsheets glued together at month-end. Pipeline attribution? Guess.</>, visual: <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', fontSize: 12 }}>last sync: 14d ago</span> },
            ].map((c) => (
              <StaggerItem className="p-card" key={c.name}>
                <div className="p-card-head"><span className="name">{c.name}</span><span className="status"><span className="d"></span>disconnected</span></div>
                <div className="p-visual">{c.visual}</div>
                <p>{c.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal as="p" className="problem-close">You're not running LinkedIn growth. <b>You're managing 6 broken tools.</b></Reveal>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="solution">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">The Linkziy Way</span>
            <h2>One system. Two engines. Endless pipeline.</h2>
            <p>Linkziy collapses the fragmented LinkedIn stack into one OS — your outbound prospecting and your inbound content engine, running side by side.</p>
          </Reveal>
          <div className="engines">
            <Reveal className="engine-card outbound">
              <span className="engine-tag">Outbound Engine</span>
              <h3>Prospect. Sequence. Book meetings.</h3>
              <p>Pull leads from anywhere on LinkedIn, enrich them, score for ICP fit, and send personalized sequences — at human pace, safe for your account.</p>
              <ul className="engine-list">
                <li><CheckCircle2 size={16} color="#312F4B" />Data collection from Sales Nav, posts, groups, events</li>
                <li><CheckCircle2 size={16} color="#312F4B" />AI sequences that sound human, not templated</li>
                <li><CheckCircle2 size={16} color="#312F4B" /><Link to="/product#warmup">Lead Warmup</Link> — engage first so connects accept</li>
                <li><CheckCircle2 size={16} color="#312F4B" /><Link to="/product#reports">White-label Client Reports</Link> for agencies</li>
              </ul>
            </Reveal>
            <div className="engine-plus">+</div>
            <Reveal delay={0.1} className="engine-card inbound">
              <span className="engine-tag">Inbound Engine</span>
              <h3>Publish. Grow. Get inbound.</h3>
              <p>AI-assisted writing, viral hook library, carousel builder, weeks of content scheduled — so your LinkedIn brand compounds while you sleep.</p>
              <ul className="engine-list">
                <li><CheckCircle2 size={16} color="#16C98D" />AI writes posts and carousels in your voice</li>
                <li><CheckCircle2 size={16} color="#16C98D" />500+ viral hooks, scored by historical performance</li>
                <li><CheckCircle2 size={16} color="#16C98D" />Schedule weeks in advance, AI-optimized for reach</li>
                <li><CheckCircle2 size={16} color="#16C98D" /><Link to="/product#branding">Personal Branding stack</Link> — profile + posts + DMs aligned</li>
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="platform-strip">
            <span className="l">Platform OS — unified for both engines</span>
            <div className="platform-tags">
              {['Multi-account', 'Unified inbox', 'Team workspace', 'CRM-style management', 'Analytics'].map(t => <span className="tag-chip" key={t}>{t}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* DATA COLLECTION */}
      <section className="datacol">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Data Collection</span>
            <h2>Three ways to fuel your pipeline.</h2>
            <p>Start from a list of LinkedIn URLs, a Sales Navigator search, or tap straight into Linkziy's verified datasets.</p>
          </Reveal>
          <Stagger className="dc-grid">
            <StaggerItem className="dc-card rec">
              <span className="dc-badge">Recommended</span>
              <div className="dc-visual">
                <svg width="140" height="70" viewBox="0 0 140 70" fill="none">
                  <rect x="4" y="8" width="132" height="14" rx="4" fill="#ECEAE2" /><rect x="4" y="28" width="100" height="14" rx="4" fill="#ECEAE2" /><rect x="4" y="48" width="116" height="14" rx="4" fill="#ECEAE2" /><circle cx="126" cy="35" r="7" fill="#16C98D" opacity="0.85" />
                </svg>
              </div>
              <h3>Linkziy datasets</h3>
              <p>Skip the scraping. Query continuously refreshed pools of verified decision-makers, funded startups, hiring spikes, vertical-specific lists.</p>
            </StaggerItem>
            <StaggerItem className="dc-card">
              <span className="dc-badge">Bring your own</span>
              <div className="dc-visual"><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-dim)', textAlign: 'center' }}>linkedin.com/in/jane-doe<br />linkedin.com/company/acme<br />+ 247 more…</span></div>
              <h3>LinkedIn URLs</h3>
              <p>Drop a list of profile or company links — paste, upload CSV, or hit the API.</p>
            </StaggerItem>
            <StaggerItem className="dc-card">
              <span className="dc-badge">Power user</span>
              <div className="dc-visual"><div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>{['VP Sales', '50–500', 'EU', 'SaaS', '+3'].map(t => <span className="tag-chip" key={t}>{t}</span>)}</div></div>
              <h3>Sales Navigator filters</h3>
              <p>Pipe a Sales Nav search or saved list — we respect every filter and pull the full result set.</p>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <Workflow />

      {/* AI ENGINE */}
      <section className="ai-engine">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Powered by Linkziy AI</span>
            <h2>AI runs underneath everything.</h2>
            <p>Not a feature. The infrastructure. Linkziy AI enriches every lead, scores every ICP, writes every opener, and suggests every reply — across both engines, in real time.</p>
          </Reveal>
          <Stagger className="ai-pipeline">
            {[['01', 'Enrich', 'Profile · company · tech · posts'], ['02', 'Qualify', 'ICP fit & intent'], ['03', 'Write', 'Openers · posts · carousels'], ['04', 'Reply', 'Context-aware reply drafts'], ['05', 'Optimize', 'A/B variants · sending pace']].map(([n, t, d]) => (
              <StaggerItem className="ai-pipe-step" key={n}><span className="n">{n}</span><h4>{t}</h4><p>{d}</p></StaggerItem>
            ))}
          </Stagger>
          <Stagger className="ai-features">
            <StaggerItem className="ai-feat"><div className="label">Personalization</div><div className="stat">8.4×</div><h4>reply rate uplift</h4><div className="ai-feat-visual"></div><p className="desc">AI reads each profile, recent posts, and company news, then writes an opener that sounds like you. No templates.</p></StaggerItem>
            <StaggerItem className="ai-feat"><div className="label">Reply intelligence</div><div className="stat">&lt;60s</div><h4>reply turnaround</h4><div className="ai-feat-visual"></div><p className="desc">Every inbound message is scored hot / warm / cold, with a draft reply ready in your voice.</p></StaggerItem>
            <StaggerItem className="ai-feat"><div className="label">Content scoring</div><div className="stat">92%</div><h4>hook accuracy</h4><div className="ai-feat-visual"></div><p className="desc">Linkziy AI evaluates hooks against historical LinkedIn data and tells you which post will perform.</p></StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* RESULTS */}
      <section className="results">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Customer Results</span>
            <h2>Real pipeline, from LinkedIn.</h2>
            <p>Not "messages sent." Not "connections made." Meetings, deals, and dollars.</p>
          </Reveal>
          <div className="results-grid">
            <div className="result-cell"><div className="num"><Counter value={312} suffix="%" /></div><div className="lbl">Inbound leads in 90 days</div><div className="sub">Series B SaaS · 5 accounts</div></div>
            <div className="result-cell"><div className="num">$<Counter value={1.4} decimals={1} suffix="M" /></div><div className="lbl">Pipeline from LinkedIn</div><div className="sub">B2B agency · single quarter</div></div>
            <div className="result-cell"><div className="num"><Counter value={8.4} decimals={1} suffix="×" /></div><div className="lbl">Reply rate vs templates</div><div className="sub">Founder-led outbound</div></div>
            <div className="result-cell"><div className="num"><Counter value={6} suffix="h" /></div><div className="lbl">Saved per operator / week</div><div className="sub">avg across active users</div></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <Reveal className="section-head wrap">
          <span className="eyebrow">Customer Stories</span>
          <h2>Operators running LinkedIn as a channel.</h2>
          <p>Founders, agencies, and growth teams using Linkziy to compound outreach and content from one workspace.</p>
        </Reveal>
        <TestimonialsMarquee />
      </section>

      {/* COMPARISON */}
      <section className="comparison">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Why Teams Switch</span>
            <h2>HeyReach + Expandi. Or just Linkziy.</h2>
            <p>HeyReach scales LinkedIn outreach across many accounts. Expandi runs safe, single-seat LinkedIn cadences. Linkziy is the full Growth OS — outreach + AI content + MCP, all in one.</p>
          </Reveal>
          <Reveal className="comp-table-wrap">
            <table className="comp-table">
              <thead><tr><th>Feature</th><th className="hl">Linkziy</th><th>HeyReach</th><th>Expandi</th></tr></thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row[0]}><td className="row-lbl">{row[0]}</td><td className="hl">{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td></tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <div className="comp-links">
            <Link to="/resources#compare">vs HeyReach →</Link>
            <Link to="/resources#compare">vs Expandi →</Link>
            <Link to="/resources#compare">Full comparison →</Link>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="usecases">
        <div className="wrap">
          <div className="uc-head">
            <Reveal className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Built For Operators</span>
              <h2>Whoever runs LinkedIn as a channel.</h2>
            </Reveal>
            <Link className="btn btn-ghost" to="/solutions">See all use cases</Link>
          </div>
          <Stagger className="uc-grid">
            {useCases.map((u) => (
              <StaggerItem key={u.title}>
                <Link className="uc-card" to={`/solutions?role=${u.role}`}>
                  <h4>{u.title}</h4><p>{u.desc}</p><div className="uc-stat">{u.stat}</div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* TRUST */}
      <section className="trust">
        <div className="wrap">
          <Reveal className="trust-inner">
            <div className="trust-top">
              <div><span className="eyebrow">Trust & Safety</span><h2 style={{ marginTop: 14, fontSize: 'clamp(24px,3vw,34px)' }}>Built for safety. Respected by LinkedIn.</h2></div>
              <p>Connection throttling, dedicated proxies per account, isolated browser sessions, automatic warm-up. 12M+ actions shipped, zero account suspensions reported. <Link to="/security" style={{ color: 'var(--accent)', fontWeight: 600 }}>Read docs →</Link></p>
            </div>
            <div className="badges">
              {['GDPR Compliant', 'SOC 2 Type II', 'Dedicated Proxies', 'Account Warm-up', 'Isolated Sessions'].map((b) => (
                <div className="badge" key={b}><ShieldCheck size={22} color="#16C98D" style={{ margin: '0 auto 8px' }} /><div className="n">{b}</div><div className="v">✓ VERIFIED</div></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="pricing" id="pricing">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Pricing</span>
            <h2>One platform. Two engines. Three plans.</h2>
            <p>14-day free trial. No credit card. Cancel anytime.</p>
          </Reveal>
          <Stagger className="price-grid">
            {pricingTiers.map((tier) => (
              <StaggerItem className={`price-card ${tier.popular ? 'pop' : ''}`} key={tier.name}>
                {tier.popular && <span className="price-pop-tag">Most Popular</span>}
                <h3>{tier.name}</h3><p>{tier.desc}</p>
                <div className="price-amt">${tier.monthly}<span>/month</span></div>
                <Link className={`btn ${tier.popular ? 'btn-primary' : 'btn-ghost'}`} to="/signup">Start Free Trial</Link>
                <ul className="price-features">{tier.features.map(f => <li key={f}>✓ {f}</li>)}</ul>
              </StaggerItem>
            ))}
          </Stagger>
          <p style={{ textAlign: 'center', marginTop: 28, color: 'var(--text-dim)', fontSize: 13.5 }}>Every plan: 99.9% uptime · cancel anytime · <Link to="/pricing" style={{ color: 'var(--accent)' }}>Compare full pricing →</Link></p>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq">
        <div className="wrap">
          <div className="faq-top">
            <Reveal className="section-head" style={{ marginBottom: 0 }}><span className="eyebrow">FAQs</span><h2>Questions, honestly answered.</h2></Reveal>
            <Link className="btn btn-ghost" to="/contact">Talk to our team</Link>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="wrap">
          <Reveal className="fc-inner">
            <div className="fc-stats">
              <div className="fc-stat"><div className="v">412 <span style={{ color: 'var(--success)', fontSize: 12 }}>+38%</span></div><div className="l">REPLIES THIS MONTH</div></div>
              <div className="fc-stat"><div className="v">$1.4M <span style={{ color: 'var(--success)', fontSize: 12 }}>+$420K</span></div><div className="l">PIPELINE</div></div>
              <div className="fc-stat"><div className="v">92%</div><div className="l">HOOK ACCURACY</div></div>
            </div>
            <span className="eyebrow" style={{ position: 'relative' }}>14-day free trial · no credit card · cancel anytime</span>
            <h2>Your LinkedIn Growth OS is waiting.</h2>
            <p>Connect your LinkedIn in 60 seconds. Draft your first post with AI. Schedule it and publish across your accounts. Start getting leads.</p>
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

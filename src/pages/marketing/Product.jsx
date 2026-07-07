import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Search, Contact, Flame, Workflow, Bot, MessageSquare, Mic, FileBarChart2,
  UserCircle2, PenTool, Rss, Video, CalendarClock, Zap, UserCog, SlidersHorizontal, Play, CheckCircle2
} from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import '../../styles/marketing.css'

const outreach = [
  { id: 'data-collection', icon: Search, t: 'Data Collection', d: 'Pull leads from Sales Navigator searches, post engagers, group members, and event attendees into one unified workspace.' },
  { id: 'enrichment', icon: Contact, t: 'Lead Enrichment', d: 'Verified email and phone, attached to every contact automatically, validated in real time before it ever reaches a sequence.' },
  { id: 'warmup', icon: Flame, t: 'Lead Warmup', d: 'Engage with a prospect\'s posts before connecting, so acceptance rates and reply rates both climb.', badge: 'NEW' },
  { id: 'sequences', icon: Workflow, t: 'AI Sequences', d: 'Multi-step, AI-personalized cadences that read each profile and write an opener that sounds like you.' },
  { id: 'automation', icon: Bot, t: 'LinkedIn Automation', d: 'Cloud-hosted with a dedicated IP per account. Connection requests and follow-ups paced like a human.' },
  { id: 'auto-reply', icon: MessageSquare, t: 'Auto-reply (AI)', d: 'Draft or send replies in your tone the moment a prospect responds, day or night.' },
  { id: 'voice', icon: Mic, t: 'Voice Messages', d: 'AI-cloned voice notes personalized per prospect — a hand-crafted feel at outbound scale.', badge: 'NEW' },
  { id: 'reports', icon: FileBarChart2, t: 'Client Reports', d: 'White-label PDFs and live dashboards your clients can check without pinging you for updates.', badge: 'NEW' },
]

const content = [
  { id: 'branding', icon: UserCircle2, t: 'Personal Branding', d: 'The full stack for a LinkedIn brand that compounds — profile, posts, and DMs, all aligned.', badge: 'NEW' },
  { id: 'ai-writer', icon: PenTool, t: 'AI Content Writer', d: 'Posts, blog-to-post, and video-to-post — generated in your voice, not a generic template.' },
  { id: 'blog-to-post', icon: Rss, t: 'Blog to Post', d: 'Paste any blog URL and get a LinkedIn-native post, hook and all, in seconds.', badge: 'NEW' },
  { id: 'video-to-post', icon: Video, t: 'Video to Post', d: 'YouTube, Loom, or a raw MP4 — turned into a post that captures the best moment.', badge: 'NEW' },
  { id: 'scheduler', icon: CalendarClock, t: 'Content Scheduler', d: 'A real calendar plus AI best-time-to-post, so weeks of content go out while you focus elsewhere.' },
  { id: 'hooks', icon: Zap, t: 'Viral Hook Library', d: '500+ hooks scored against historical LinkedIn performance data before you ever hit publish.' },
  { id: 'profile-optimizer', icon: UserCog, t: 'Profile Optimizer', d: 'A headline and about section rewritten to convert profile visits into conversations.' },
  { id: 'brand-voice', icon: SlidersHorizontal, t: 'Brand Voice Rules', d: 'Lock your tone, CTAs, and hashtags once — every AI output respects them from then on.' },
]

function FeatureCard({ f }) {
  const Icon = f.icon
  return (
    <StaggerItem className="card card-hover" id={f.id} style={{ padding: 26, scrollMarginTop: 100 }}>
      <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
        <Icon size={20} color="var(--accent)" />
      </div>
      <h4 style={{ fontSize: 16.5, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
        {f.t}{f.badge && <span className="pill pill-cyan" style={{ fontSize: 9 }}>{f.badge}</span>}
      </h4>
      <p style={{ fontSize: 13.5, color: 'var(--text-dim)', lineHeight: 1.6 }}>{f.d}</p>
    </StaggerItem>
  )
}

export default function Product() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow"><span className="dot"></span> Product</span>
            <h1>One product. Two engines. Every LinkedIn motion.</h1>
            <p>Outbound prospecting and inbound content, powered by the same AI layer, living in the same dashboard. Explore every module below.</p>
            <div className="hero-ctas" style={{ marginTop: 28 }}>
              <Link className="btn btn-primary" to="/signup">Start Free Trial <ArrowRight className="btn-arrow" size={14} /></Link>
              <Link className="btn btn-ghost" to="#demo">Watch the tour <Play size={14} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="datacol">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Outbound Engine</span>
            <h2>Prospect. Sequence. Book meetings.</h2>
            <p>Everything needed to turn a cold LinkedIn profile into a booked meeting, without leaving the dashboard.</p>
          </Reveal>
          <Stagger className="uc-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {outreach.map((f) => <FeatureCard f={f} key={f.id} />)}
          </Stagger>
        </div>
      </section>

      <section className="datacol" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Inbound Engine</span>
            <h2>Publish. Grow. Get inbound.</h2>
            <p>An AI content system built specifically for LinkedIn's format, algorithm, and attention span.</p>
          </Reveal>
          <Stagger className="uc-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {content.map((f) => <FeatureCard f={f} key={f.id} />)}
          </Stagger>
        </div>
      </section>

      <section className="ai-engine" id="demo" style={{ paddingTop: 40, scrollMarginTop: 90 }}>
        <div className="wrap">
          <Reveal className="ai-feat" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
              <div style={{ padding: 44 }}>
                <span className="eyebrow">The full Linkziy tour</span>
                <h2 style={{ fontSize: 28, margin: '16px 0 12px' }}>See the whole OS in two minutes.</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: 14.5, marginBottom: 22 }}>A guided walkthrough of both engines — from a cold Sales Navigator search to a booked meeting, and from a blog post to a scheduled LinkedIn carousel.</p>
                <ul className="engine-list">
                  <li><CheckCircle2 size={16} color="var(--accent)" />No sign-up required to watch</li>
                  <li><CheckCircle2 size={16} color="var(--accent)" />See the unified inbox and multi-account view live</li>
                </ul>
              </div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                style={{ background: 'var(--bg)', borderLeft: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 260, cursor: 'pointer' }}
              >
                <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'linear-gradient(180deg,var(--primary-2),var(--primary))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(59,116,255,0.6)' }}>
                  <Play size={24} color="#fff" fill="#fff" />
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="solution">
        <div className="wrap">
          <Reveal className="platform-strip">
            <span className="l">Platform OS — unified for both engines</span>
            <div className="platform-tags">
              {['Multi-account', 'Unified inbox', 'Team workspace', 'CRM-style management', 'Analytics'].map(t => <span className="tag-chip" key={t}>{t}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="final-cta" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <Reveal className="fc-inner">
            <h2>Ready to run both engines?</h2>
            <p>14-day free trial. No credit card. Connect LinkedIn in under a minute.</p>
            <div className="fc-ctas">
              <Link className="btn btn-primary" to="/signup">Start Free Trial <ArrowRight className="btn-arrow" size={14} /></Link>
              <Link className="btn btn-ghost" to="/pricing">View pricing</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight, Download, BookOpen } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import { comparisonRows } from '../../data/content.js'
import '../../styles/marketing.css'

const posts = [
  { t: 'LinkedIn Automation in 2026: what works, what gets you banned', cat: 'Playbook', read: '9 min', d: 'Connection limits, warm-up curves, and the automation patterns LinkedIn actually flags.' },
  { t: 'The 40% reply rate sequence, broken down line by line', cat: 'Tactics', read: '6 min', d: 'Why generic templates fail and what the AI changes about the first message.' },
  { t: 'Multi-account LinkedIn for agencies: a practical setup guide', cat: 'Agencies', read: '11 min', d: 'Proxies, isolated sessions, and client reporting that doesn\'t eat your Fridays.' },
  { t: 'We analyzed 50,000 hooks. Here\'s what actually gets read.', cat: 'Content', read: '7 min', d: 'The hook patterns that consistently outperform, and the ones that quietly kill reach.' },
  { t: 'ICP scoring for LinkedIn: what "fit" should actually mean', cat: 'Outbound', read: '8 min', d: 'Moving past job title matching into signal-based prioritization.' },
  { t: 'Founder-led growth: running outbound and content solo', cat: 'Founders', read: '5 min', d: 'A realistic weekly rhythm for founders without an SDR or content team yet.' },
]

const glossary = [
  { t: 'ICP', d: 'Ideal Customer Profile — the firmographic and behavioral signals that predict a good-fit lead.' },
  { t: 'Warm-up', d: 'Gradually increasing a LinkedIn account\'s activity to avoid platform restrictions.' },
  { t: 'Sequence', d: 'A scheduled series of connection requests, messages, and follow-ups sent to a lead.' },
  { t: 'Hook', d: 'The first 1–2 lines of a post, written to stop the scroll before "see more."' },
]

export default function Resources() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow"><span className="dot"></span> Resources</span>
            <h1>Playbooks, benchmarks, and tactics for LinkedIn growth.</h1>
            <p>Everything we've learned running outbound and content for thousands of LinkedIn accounts.</p>
          </Reveal>
        </div>
      </section>

      <section className="datacol" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="ai-feat" style={{ marginBottom: 40 }}>
            <span className="pill pill-cyan">Featured</span>
            <h3 style={{ fontSize: 22, margin: '14px 0 10px' }}>LinkedIn Automation in 2026: what works, what gets you banned</h3>
            <p className="desc" style={{ maxWidth: 640 }}>Connection limits, warm-up curves, and the exact automation patterns that trigger LinkedIn's restrictions — plus what hasn't changed in three years.</p>
            <Link className="btn btn-ghost btn-sm" style={{ marginTop: 16 }} to="#">Read the playbook <ArrowRight size={14} /></Link>
          </Reveal>
          <Stagger className="uc-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
            {posts.map(p => (
              <StaggerItem className="card card-hover" style={{ padding: 22 }} key={p.t}>
                <span className="tag-chip" style={{ marginBottom: 14, display: 'inline-block' }}>{p.cat} · {p.read}</span>
                <h4 style={{ fontSize: 15.5, lineHeight: 1.35, marginBottom: 8 }}>{p.t}</h4>
                <p style={{ fontSize: 12.5, color: 'var(--text-dim)' }}>{p.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="comparison" id="compare" style={{ scrollMarginTop: 90 }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Compare Linkziy</span>
            <h2>HeyReach + Expandi. Or just Linkziy.</h2>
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
        </div>
      </section>

      <section className="datacol" id="glossary" style={{ scrollMarginTop: 90, paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow"><BookOpen size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: -1 }} />Glossary</span>
            <h2>Outbound terminology, defined.</h2>
          </Reveal>
          <Stagger className="dc-grid" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
            {glossary.map(g => (
              <StaggerItem className="card" style={{ padding: 20 }} key={g.t}>
                <h4 style={{ fontSize: 15, marginBottom: 8, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{g.t}</h4>
                <p style={{ fontSize: 12.5, color: 'var(--text-dim)', lineHeight: 1.55 }}>{g.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="ai-engine" id="tools" style={{ scrollMarginTop: 90 }}>
        <div className="wrap">
          <Reveal className="ai-feat" style={{ maxWidth: 620, margin: '0 auto', textAlign: 'center' }}>
            <Download size={26} color="var(--accent)" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontSize: 20, marginBottom: 8 }}>LinkedIn Video Downloader</h3>
            <p className="desc" style={{ marginBottom: 20 }}>Free, no signup, no watermark. Paste any public LinkedIn video URL.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <input className="form-field-input" placeholder="https://linkedin.com/posts/..." style={{ flex: 1, background: 'var(--bg)', border: '1px solid var(--border-strong)', borderRadius: 10, padding: '12px 14px', color: 'var(--text)', fontSize: 13.5 }} />
              <button className="btn btn-primary">Download</button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

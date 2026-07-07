import { Plus, Zap, PenSquare } from 'lucide-react'
import Reveal from '../../components/Reveal.jsx'
import { contentQueue, topHooks } from '../../data/dashboardData.js'
import './app-widgets.css'

const YEAR = 2026, MONTH = 6 // July (0-indexed)
const daysInMonth = new Date(YEAR, MONTH + 1, 0).getDate()
const firstDayOfWeek = new Date(YEAR, MONTH, 1).getDay()
const today = new Date(YEAR, MONTH, 6)
const postDays = [8, 9, 10, 13, 17, 21, 24, 28]

export default function Content() {
  const cells = []
  for (let i = 0; i < firstDayOfWeek; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <>
      <div className="app-page-head">
        <div><h1>Content</h1><p>Your LinkedIn content calendar, AI hooks, and publishing queue.</p></div>
        <button className="btn btn-primary btn-sm"><PenSquare size={14} /> New Post</button>
      </div>

      <div className="dash-grid">
        <Reveal className="panel">
          <div className="panel-head"><h3>July 2026</h3><span style={{ fontSize: 12, color: 'var(--text-dim)' }}>{postDays.length} posts scheduled</span></div>
          <div className="cal-grid">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div className="cal-day-label" key={d}>{d}</div>)}
            {cells.map((d, i) => (
              <div key={i} className={`cal-cell ${d && postDays.includes(d) ? 'has-post' : ''} ${d === today.getDate() ? 'today' : ''}`}>
                {d && <>{d}{postDays.includes(d) && <span className="dot"></span>}</>}
              </div>
            ))}
          </div>
        </Reveal>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Reveal className="panel" style={{ padding: 0, overflow: 'hidden' }} delay={0.05}>
            <div className="panel-head" style={{ padding: '20px 20px 0' }}><h3>Upcoming Posts</h3></div>
            {contentQueue.map((c) => (
              <div className="post-preview-card" key={c.title}>
                <div className="thumb"></div>
                <div><div style={{ fontSize: 13, fontWeight: 600 }}>{c.title}</div><div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 3 }}>{c.date} · {c.type}</div></div>
              </div>
            ))}
          </Reveal>

          <Reveal className="panel" delay={0.1}>
            <div className="panel-head"><h3><Zap size={13} style={{ display: 'inline', marginRight: 4, verticalAlign: -1 }} />Top Hooks</h3></div>
            {topHooks.map((h) => (
              <div key={h.text} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span className="pill pill-cyan">{h.score}</span>
                <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{h.text}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </>
  )
}

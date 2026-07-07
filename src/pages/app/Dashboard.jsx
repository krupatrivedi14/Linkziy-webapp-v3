import { Link } from 'react-router-dom'
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { UserPlus, PenSquare, ListPlus, MessageSquare, Flame, TrendingUp, FileText } from 'lucide-react'
import Reveal from '../../components/Reveal.jsx'
import Counter from '../../components/Counter.jsx'
import { leadsData, contentQueue, replyTrend } from '../../data/dashboardData.js'
import './app-widgets.css'

const hotLeads = leadsData.filter(l => l.status === 'Hot').concat(leadsData.filter(l => l.status === 'Warm')).slice(0, 4)

export default function Dashboard() {
  return (
    <>
      <div className="app-page-head">
        <div>
          <h1>Good morning, Jane.</h1>
          <p>Here's what's happening across your Growth OS.</p>
        </div>
        <div className="quick-actions">
          <Link className="btn btn-ghost btn-sm" to="/app/leads"><UserPlus size={14} /> Add Leads</Link>
          <Link className="btn btn-ghost btn-sm" to="/app/sequences"><ListPlus size={14} /> New Sequence</Link>
          <Link className="btn btn-primary btn-sm" to="/app/content"><PenSquare size={14} /> New Post</Link>
        </div>
      </div>

      <Reveal className="stat-row" y={12}>
        <div className="stat-card"><div className="lbl">Replies this month</div><div className="val"><Counter value={412} /></div><div className="delta">▲ 38% vs last month</div></div>
        <div className="stat-card"><div className="lbl">Pipeline generated</div><div className="val">$<Counter value={1.4} decimals={1} suffix="M" /></div><div className="delta">▲ $420K vs last month</div></div>
        <div className="stat-card"><div className="lbl">Reply rate vs templates</div><div className="val"><Counter value={8.4} decimals={1} suffix="×" /></div><div className="delta">▲ steady this week</div></div>
        <div className="stat-card"><div className="lbl">Content hook accuracy</div><div className="val"><Counter value={92} suffix="%" /></div><div className="delta">▲ 3pt this week</div></div>
      </Reveal>

      <div className="dash-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Reveal className="panel" y={12} delay={0.05}>
            <div className="panel-head"><h3>Replies — last 7 days</h3><Link to="/app/analytics">Full analytics →</Link></div>
            <div style={{ width: '100%', height: 180 }}>
              <ResponsiveContainer>
                <LineChart data={replyTrend}>
                  <XAxis dataKey="day" stroke="var(--text-dim)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: '#FFFFFF', border: '1.5px solid rgba(46,44,72,0.26)', borderRadius: 10, fontSize: 12, color: '#2E2C48' }} />
                  <Line type="monotone" dataKey="replies" stroke="#16C98D" strokeWidth={2.5} dot={{ fill: '#16C98D', r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Reveal>

          <Reveal className="panel" y={12} delay={0.1}>
            <div className="panel-head"><h3>Recent Activity</h3></div>
            {[
              { icon: MessageSquare, t: 'Sarah Chen replied: "Yes, send me a calendar link!"', time: '2 minutes ago' },
              { icon: Flame, t: 'AI flagged 3 new hot leads from your ICP scoring', time: '38 minutes ago' },
              { icon: FileText, t: 'Post "The 40% reply rate sequence" published', time: '2 hours ago' },
              { icon: TrendingUp, t: 'Sequence "Post engagers" crossed 50% reply rate', time: '5 hours ago' },
            ].map((a) => (
              <div className="activity-item" key={a.t}>
                <div className="icon"><a.icon size={15} color="var(--accent)" /></div>
                <div><div className="t">{a.t}</div><div className="time">{a.time}</div></div>
              </div>
            ))}
          </Reveal>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Reveal className="panel" y={12} delay={0.05}>
            <div className="panel-head"><h3>Hot & Warm Leads</h3><Link to="/app/leads">View all →</Link></div>
            {hotLeads.map((l) => (
              <div className="hot-lead-row" key={l.name}>
                <div className="avatar" style={{ width: 30, height: 30, fontSize: 11 }}>{l.name.split(' ').map(w => w[0]).join('')}</div>
                <div className="info"><div className="n">{l.name}</div><div className="r">{l.title} · {l.company}</div></div>
                <span className={`score ${l.status === 'Hot' ? 'pill pill-red' : 'pill pill-warn'}`}>{l.score}</span>
              </div>
            ))}
          </Reveal>

          <Reveal className="panel" y={12} delay={0.1}>
            <div className="panel-head"><h3>Scheduled Content</h3><Link to="/app/content">Calendar →</Link></div>
            {contentQueue.slice(0, 3).map((c) => (
              <div className="activity-item" key={c.title}>
                <div className="icon"><PenSquare size={15} color="var(--accent)" /></div>
                <div><div className="t">{c.title}</div><div className="time">{c.date} · {c.type}</div></div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </>
  )
}

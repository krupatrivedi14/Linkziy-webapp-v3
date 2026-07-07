import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts'
import Reveal from '../../components/Reveal.jsx'
import Counter from '../../components/Counter.jsx'
import { replyTrend, pipelineBySource, contentPerformance } from '../../data/dashboardData.js'
import './app-widgets.css'

const COLORS = ['#16C98D', '#312F4B', '#6B698A', '#2FE6A6']
const tooltipStyle = { background: '#FFFFFF', border: '1.5px solid rgba(46,44,72,0.26)', borderRadius: 10, fontSize: 12, color: '#2E2C48' }

export default function Analytics() {
  return (
    <>
      <div className="app-page-head">
        <div><h1>Analytics</h1><p>Real pipeline attribution — not vanity metrics.</p></div>
      </div>

      <Reveal className="stat-row" y={12}>
        <div className="stat-card"><div className="lbl">Meetings booked</div><div className="val"><Counter value={47} /></div><div className="delta">▲ 12 vs last month</div></div>
        <div className="stat-card"><div className="lbl">Deals influenced</div><div className="val"><Counter value={19} /></div><div className="delta">▲ 4 vs last month</div></div>
        <div className="stat-card"><div className="lbl">Avg. reply turnaround</div><div className="val">&lt;60s</div><div className="delta">steady</div></div>
        <div className="stat-card"><div className="lbl">Hook accuracy</div><div className="val"><Counter value={92} suffix="%" /></div><div className="delta">▲ 3pt this week</div></div>
      </Reveal>

      <div className="dash-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 20 }}>
        <Reveal className="panel">
          <div className="panel-head"><h3>Reply rate trend</h3></div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <LineChart data={replyTrend}>
                <XAxis dataKey="day" stroke="var(--text-dim)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-dim)" fontSize={11} tickLine={false} axisLine={false} width={28} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="replies" stroke="#16C98D" strokeWidth={2.5} dot={{ fill: '#16C98D', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Reveal>

        <Reveal className="panel" delay={0.05}>
          <div className="panel-head"><h3>Pipeline by source</h3></div>
          <div style={{ width: '100%', height: 220, display: 'flex', alignItems: 'center' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pipelineBySource} dataKey="value" nameKey="source" innerRadius={55} outerRadius={80} paddingAngle={3}>
                  {pipelineBySource.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                <Legend wrapperStyle={{ fontSize: 11, color: 'var(--text-dim)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Reveal>
      </div>

      <Reveal className="panel" delay={0.1}>
        <div className="panel-head"><h3>Content performance — impressions per post</h3></div>
        <div style={{ width: '100%', height: 220 }}>
          <ResponsiveContainer>
            <BarChart data={contentPerformance}>
              <XAxis dataKey="post" stroke="var(--text-dim)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-dim)" fontSize={11} tickLine={false} axisLine={false} width={36} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="impressions" fill="#312F4B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Reveal>
    </>
  )
}

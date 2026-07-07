import { useState, useMemo } from 'react'
import { Search, UserPlus, Plus } from 'lucide-react'
import Reveal from '../../components/Reveal.jsx'
import { leadsData } from '../../data/dashboardData.js'
import './app-widgets.css'

const filters = ['All', 'Hot', 'Warm', 'Cold']
const statusColor = { Hot: 'var(--danger)', Warm: 'var(--warn)', Cold: 'var(--text-dim)' }

export default function Leads() {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return leadsData.filter((l) => {
      const matchesFilter = filter === 'All' || l.status === filter
      const matchesQuery = (l.name + l.company + l.title).toLowerCase().includes(query.toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [filter, query])

  return (
    <>
      <div className="app-page-head">
        <div><h1>Leads</h1><p>{leadsData.length} leads across all sources, enriched and scored automatically.</p></div>
        <button className="btn btn-primary btn-sm"><UserPlus size={14} /> Add Leads</button>
      </div>

      <div className="filter-bar">
        {filters.map((f) => (
          <button key={f} className={`filter-chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
        <div className="filter-search">
          <Search size={14} color="var(--text-dim)" />
          <input placeholder="Search leads..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <Reveal className="panel" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr><th>Lead</th><th>ICP Score</th><th>Status</th><th>Source</th><th>Last activity</th><th></th></tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.name}>
                <td>
                  <div className="lead-name-cell">
                    <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{l.name.split(' ').map(w => w[0]).join('')}</div>
                    <div><div className="n">{l.name}</div><div className="r">{l.title} · {l.company}</div></div>
                  </div>
                </td>
                <td>
                  <span className="score-bar-track"><span className="score-bar-fill" style={{ width: `${l.score}%`, background: statusColor[l.status] }}></span></span>
                  {l.score}
                </td>
                <td><span className={`pill ${l.status === 'Hot' ? 'pill-red' : l.status === 'Warm' ? 'pill-warn' : 'pill-blue'}`}>{l.status}</span></td>
                <td style={{ color: 'var(--text-muted)' }}>{l.source}</td>
                <td style={{ color: 'var(--text-dim)' }}>{l.last}</td>
                <td><button className="btn btn-ghost btn-sm"><Plus size={13} /> Sequence</button></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-dim)', padding: 40 }}>No leads match this filter.</td></tr>
            )}
          </tbody>
        </table>
      </Reveal>
    </>
  )
}

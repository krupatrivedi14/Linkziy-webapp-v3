import { Plus, Play, Pause, FileEdit } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import { sequencesData } from '../../data/dashboardData.js'
import './app-widgets.css'

const statusIcon = { Active: Play, Paused: Pause, Draft: FileEdit }
const statusPill = { Active: 'pill-green', Paused: 'pill-warn', Draft: 'pill-blue' }

export default function Sequences() {
  return (
    <>
      <div className="app-page-head">
        <div><h1>Sequences</h1><p>Multi-step, AI-personalized cadences running across your accounts.</p></div>
        <button className="btn btn-primary btn-sm"><Plus size={14} /> New Sequence</button>
      </div>

      <Stagger className="seq-grid">
        {sequencesData.map((s) => {
          const Icon = statusIcon[s.status]
          return (
            <StaggerItem className="seq-card" key={s.name}>
              <div className="seq-card-head">
                <div>
                  <span className={`pill ${statusPill[s.status]}`}><Icon size={11} /> {s.status}</span>
                  <h4 style={{ fontSize: 16, marginTop: 10, maxWidth: 320 }}>{s.name}</h4>
                </div>
              </div>
              <div className="seq-steps-row">
                {Array.from({ length: s.steps }).map((_, i) => (
                  <div className="seq-step-dot" key={i}>{i + 1}</div>
                ))}
              </div>
              <div className="seq-stats-row">
                <div><div className="s">{s.leads}</div><div className="l">LEADS ENROLLED</div></div>
                <div><div className="s">{s.replyRate}</div><div className="l">REPLY RATE</div></div>
                <div><div className="s">{s.steps}</div><div className="l">STEPS</div></div>
              </div>
            </StaggerItem>
          )
        })}
      </Stagger>
    </>
  )
}

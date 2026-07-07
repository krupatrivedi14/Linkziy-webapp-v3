import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import Reveal from '../../components/Reveal.jsx'
import { teamData } from '../../data/dashboardData.js'
import './app-widgets.css'

export default function Team() {
  const [inviting, setInviting] = useState(false)

  return (
    <>
      <div className="app-page-head">
        <div><h1>Team</h1><p>Roles, permissions, and per-client account access.</p></div>
        <button className="btn btn-primary btn-sm" onClick={() => setInviting(!inviting)}><UserPlus size={14} /> Invite member</button>
      </div>

      {inviting && (
        <Reveal className="panel" style={{ marginBottom: 20, display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <div className="form-field" style={{ flex: 1 }}><label>Email</label><input type="email" placeholder="teammate@company.com" /></div>
          <div className="form-field" style={{ width: 160 }}><label>Role</label>
            <select defaultValue="Member"><option>Admin</option><option>Member</option></select>
          </div>
          <button className="btn btn-primary" onClick={() => setInviting(false)}>Send invite</button>
        </Reveal>
      )}

      <Reveal className="panel" style={{ padding: 0, overflow: 'hidden' }} delay={0.05}>
        <table className="data-table">
          <thead><tr><th>Member</th><th>Role</th><th>Accounts assigned</th><th>Status</th></tr></thead>
          <tbody>
            {teamData.map((m) => (
              <tr key={m.name}>
                <td>
                  <div className="lead-name-cell">
                    <div className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{m.name.split(' ').map(w => w[0]).join('')}</div>
                    <div className="n">{m.name}</div>
                  </div>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{m.role}</td>
                <td style={{ color: 'var(--text-muted)' }}>{m.accounts}</td>
                <td><span className={`pill ${m.status === 'Active' ? 'pill-green' : 'pill-warn'}`}>{m.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </>
  )
}

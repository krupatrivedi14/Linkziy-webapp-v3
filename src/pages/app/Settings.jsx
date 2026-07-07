import { useState } from 'react'
import Reveal from '../../components/Reveal.jsx'
import { CreditCard, Plug, Key, User } from 'lucide-react'
import './app-widgets.css'

const tabs = [
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'billing', label: 'Billing', icon: CreditCard },
  { key: 'integrations', label: 'Integrations', icon: Plug },
  { key: 'api', label: 'API', icon: Key },
]

export default function Settings() {
  const [tab, setTab] = useState('profile')

  return (
    <>
      <div className="app-page-head"><div><h1>Settings</h1><p>Manage your account, billing, and integrations.</p></div></div>

      <div className="settings-tabs">
        {tabs.map((t) => (
          <button key={t.key} className={`settings-tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            <t.icon size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: -2 }} />{t.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <Reveal className="panel" style={{ maxWidth: 500 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-field"><label>First name</label><input defaultValue="Jane" /></div>
              <div className="form-field"><label>Last name</label><input defaultValue="Doe" /></div>
            </div>
            <div className="form-field"><label>Email</label><input defaultValue="jane@company.com" /></div>
            <div className="form-field"><label>Voice tone</label>
              <select defaultValue="Professional"><option>Professional</option><option>Casual</option><option>Bold</option></select>
            </div>
            <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save changes</button>
          </div>
        </Reveal>
      )}

      {tab === 'billing' && (
        <Reveal className="panel" style={{ maxWidth: 500 }}>
          <div className="panel-head"><h3>Pro plan</h3><span className="pill pill-cyan">Active</span></div>
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 18 }}>$79/month · renews Aug 6, 2026 · 3 LinkedIn accounts</p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost btn-sm">Change plan</button>
            <button className="btn btn-ghost btn-sm">Update payment method</button>
          </div>
        </Reveal>
      )}

      {tab === 'integrations' && (
        <div className="dc-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', maxWidth: 760 }}>
          {['LinkedIn', 'Google Calendar', 'Slack', 'HubSpot', 'Salesforce', 'Zapier'].map((n) => (
            <div className="card" style={{ padding: 20 }} key={n}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10 }}>{n}</div>
              <button className="btn btn-ghost btn-sm">Connect</button>
            </div>
          ))}
        </div>
      )}

      {tab === 'api' && (
        <Reveal className="panel" style={{ maxWidth: 560 }}>
          <div className="form-field"><label>API Key</label><input readOnly value="lz_live_sk_••••••••••••4f21" /></div>
          <button className="btn btn-ghost btn-sm" style={{ marginTop: 14 }}>Regenerate key</button>
        </Reveal>
      )}
    </>
  )
}

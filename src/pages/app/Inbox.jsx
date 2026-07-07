import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Send } from 'lucide-react'
import { conversationsData } from '../../data/dashboardData.js'
import './app-widgets.css'

const tagPill = { Hot: 'pill-red', Warm: 'pill-warn', Cold: 'pill-blue' }

export default function Inbox() {
  const [active, setActive] = useState(0)
  const convo = conversationsData[active]

  return (
    <>
      <div className="app-page-head">
        <div><h1>Unified Inbox</h1><p>Every LinkedIn conversation, across every account, in one place.</p></div>
      </div>

      <div className="inbox-shell">
        <div className="inbox-list scrollbar-thin">
          {conversationsData.map((c, i) => (
            <div key={c.name} className={`inbox-row ${active === i ? 'active' : ''}`} onClick={() => setActive(i)}>
              <div className="avatar" style={{ width: 36, height: 36, fontSize: 12, flexShrink: 0 }}>{c.name.split(' ').map(w => w[0]).join('')}</div>
              <div className="info">
                <div className="top"><span className="n">{c.name}</span><span className="time">{c.time}</span></div>
                <div className="snippet">{c.snippet}</div>
                <span className={`pill ${tagPill[c.tag]}`} style={{ marginTop: 6 }}>{c.tag}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="inbox-thread">
          <div className="inbox-thread-head">
            <div className="avatar" style={{ width: 34, height: 34, fontSize: 11 }}>{convo.name.split(' ').map(w => w[0]).join('')}</div>
            <div><div style={{ fontWeight: 600, fontSize: 14 }}>{convo.name}</div><div style={{ fontSize: 11.5, color: 'var(--text-dim)' }}>{convo.company}</div></div>
            <span className={`pill ${tagPill[convo.tag]}`} style={{ marginLeft: 'auto' }}>{convo.tag}</span>
          </div>
          <div className="inbox-thread-body scrollbar-thin">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {convo.messages.map((m, i) => (
                  <div key={i} className={`msg-bubble ${m.from}`}>{m.text}</div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="inbox-ai-draft">
            <span className="lbl"><Sparkles size={11} style={{ display: 'inline', marginRight: 4, verticalAlign: -1 }} />AI-drafted reply</span>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 12 }}>
              "Happy to grab 20 minutes — here's my calendar: [link]. Looking forward to it, {convo.name.split(' ')[0]}!"
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary btn-sm">Use draft <Send size={13} /></button>
              <button className="btn btn-ghost btn-sm">Rewrite</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

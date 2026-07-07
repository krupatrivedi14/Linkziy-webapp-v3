import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import Logo from '../../components/Logo.jsx'
import './onboarding.css'

const TOTAL = 5
const easeOut = [0.16, 0.84, 0.44, 1]

function RadarProgress({ step }) {
  const segments = new Array(TOTAL).fill(0)
  const r = 20
  const circumference = 2 * Math.PI * r
  const segLen = circumference / TOTAL - 4
  return (
    <div className="boot-ring">
      <span className="lbl">{Math.min(step + 1, TOTAL)} / {TOTAL}</span>
      <svg width="48" height="48" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r={r} fill="none" stroke="var(--border)" strokeWidth="3" />
        {segments.map((_, i) => {
          const filled = i <= step
          const offset = (circumference / TOTAL) * i
          return (
            <circle
              key={i} cx="24" cy="24" r={r} fill="none"
              stroke={filled ? 'var(--accent)' : 'transparent'}
              strokeWidth="3" strokeLinecap="round"
              strokeDasharray={`${segLen} ${circumference - segLen}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 24 24)"
              style={{ transition: 'stroke 0.4s ease' }}
            />
          )
        })}
      </svg>
    </div>
  )
}

function ConnectGraphic({ connecting, connected }) {
  return (
    <div className="boot-node-graphic">
      <svg viewBox="0 0 220 120" width="100%" height="100%">
        <defs>
          <linearGradient id="obLine" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#312F4B" /><stop offset="1" stopColor="#16C98D" />
          </linearGradient>
        </defs>
        <line x1="40" y1="60" x2="180" y2="60" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="6 6" />
        {(connecting || connected) && (
          <motion.line x1="40" y1="60" x2="180" y2="60" stroke="url(#obLine)" strokeWidth="2.5"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease: 'easeInOut' }} />
        )}
        <circle cx="40" cy="60" r="22" fill="var(--surface-2)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="40" y="65" textAnchor="middle" fontSize="18" fill="#2E2C48" fontFamily="var(--font-display)">L</text>
        <circle cx="180" cy="60" r="22" fill={connected ? 'rgba(47,230,166,0.18)' : 'var(--surface-2)'} stroke={connected ? 'var(--mint-2)' : 'var(--border-strong)'} strokeWidth="1.5" />
        <g transform="translate(171, 51)" fill={connected ? '#16C98D' : '#9B99A8'}>
          <path d="M4.14 18H.6V6h3.54v12zM2.37 4.5A2.05 2.05 0 1 1 2.4.4a2.05 2.05 0 0 1-.03 4.1zM18 18h-3.53v-6.16c0-1.47-.53-2.47-1.84-2.47-1 0-1.6.68-1.87 1.33-.1.23-.12.56-.12.88V18H7.1s.05-10.94 0-12h3.54v1.7a3.5 3.5 0 0 1 3.18-1.76c2.32 0 4.06 1.52 4.06 4.78V18z"/>
        </g>
        {connecting && !connected && (
          <motion.circle cx="110" cy="60" r="5" fill="#16C98D" animate={{ cx: [40, 180] }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
        )}
      </svg>
    </div>
  )
}

const voices = [
  { key: 'professional', t: 'Professional', d: 'Polished, credible', sample: "Hi Alex — noticed your team's recent Series B. Curious how you're thinking about outbound as you scale the SDR org?" },
  { key: 'casual', t: 'Casual', d: 'Friendly, direct', sample: "Hey Alex! Saw the Series B news, congrats. Quick one — how are you all handling outbound right now?" },
  { key: 'bold', t: 'Bold', d: 'Confident, punchy', sample: "Alex — Series B, new SDR budget, and still doing outbound manually? Let's fix that in 15 minutes." },
]

export default function Onboarding() {
  const [step, setStep] = useState(0)
  const [connecting, setConnecting] = useState(false)
  const [connected, setConnected] = useState(false)
  const [role, setRole] = useState('Founder')
  const [size, setSize] = useState('1–10')
  const [voice, setVoice] = useState('professional')
  const [outbound, setOutbound] = useState(true)
  const [inbound, setInbound] = useState(true)
  const navigate = useNavigate()

  function connectLinkedIn() {
    setConnecting(true)
    setTimeout(() => {
      setConnected(true)
      setTimeout(() => setStep(1), 700)
    }, 1400)
  }

  return (
    <div className="boot-screen">
      <div className="boot-bg" />
      <Link className="boot-skip" to="/app">Skip for now</Link>
      <RadarProgress step={step} />

      <div className="boot-content">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: easeOut }}>
              <div style={{ marginBottom: 28 }}><Logo size={32} /></div>
              <span className="boot-eyebrow">Step 1 of 5 · System check</span>
              <h1 className="boot-title">Let's connect your LinkedIn.</h1>
              <p className="boot-sub">Your Growth OS needs a live connection to run outreach and publish content. Nothing happens without your say-so.</p>
              <ConnectGraphic connecting={connecting} connected={connected} />
              <button className="btn btn-primary boot-connect-btn" onClick={connectLinkedIn} disabled={connecting}>
                {connecting ? <><Loader2 size={15} className="spin" /> {connected ? 'Connected' : 'Establishing secure connection...'}</> : <>Connect LinkedIn <ArrowRight size={14} /></>}
              </button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: easeOut }}>
              <span className="boot-eyebrow">Step 2 of 5 · Calibration</span>
              <h1 className="boot-title">Calibrating your ICP.</h1>
              <p className="boot-sub">A couple of quick signals so the AI scores leads the way you would.</p>
              <span className="chip-section-label">Your role</span>
              <div className="chip-group">
                {['Founder', 'Sales', 'Agency', 'Recruiter', 'Marketer'].map(r => (
                  <button key={r} className={`chip ${role === r ? 'active' : ''}`} onClick={() => setRole(r)}>{r}</button>
                ))}
              </div>
              <span className="chip-section-label">Company size</span>
              <div className="chip-group">
                {['1–10', '11–50', '51–200', '200+'].map(s => (
                  <button key={s} className={`chip ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
              <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => setStep(2)}>Continue <ArrowRight size={14} /></button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: easeOut }}>
              <span className="boot-eyebrow">Step 3 of 5 · Voice tuning</span>
              <h1 className="boot-title">Tune your voice.</h1>
              <p className="boot-sub">Every AI opener, reply, and post will follow this tone. You can adjust it anytime.</p>
              <div className="voice-cards">
                {voices.map(v => (
                  <div key={v.key} className={`voice-card ${voice === v.key ? 'active' : ''}`} onClick={() => setVoice(v.key)}>
                    <div className="t">{v.t}</div><div className="d">{v.d}</div>
                  </div>
                ))}
              </div>
              <div className="voice-preview">
                <span className="k">Live preview — opener to a prospect</span>
                <AnimatePresence mode="wait">
                  <motion.p key={voice} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                    {voices.find(v => v.key === voice).sample}
                  </motion.p>
                </AnimatePresence>
              </div>
              <button className="btn btn-primary" onClick={() => setStep(3)}>Continue <ArrowRight size={14} /></button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4, ease: easeOut }}>
              <span className="boot-eyebrow">Step 4 of 5 · Engines</span>
              <h1 className="boot-title">Bring your engines online.</h1>
              <p className="boot-sub">You can run one or both. Most operators start with both.</p>
              <div className="engine-toggle-row">
                <div className="engine-toggle">
                  <div><div className="t">Outbound Engine</div><div className="d">Prospecting, sequences, automation</div></div>
                  <div className={`switch ${outbound ? 'on' : ''}`} onClick={() => setOutbound(!outbound)}><div className="switch-dot"></div></div>
                </div>
                <div className="engine-toggle">
                  <div><div className="t">Inbound Engine</div><div className="d">Content writing, scheduling, hooks</div></div>
                  <div className={`switch ${inbound ? 'on' : ''}`} onClick={() => setInbound(!inbound)}><div className="switch-dot"></div></div>
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => setStep(4)}>Launch my Growth OS <ArrowRight size={14} /></button>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="s4" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: easeOut }}>
              <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 14 }}
                style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(180deg,var(--primary-2),var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', boxShadow: '0 0 50px rgba(0,224,255,0.5)' }}
              >
                <CheckCircle2 size={30} color="#fff" />
              </motion.div>
              <span className="boot-eyebrow">Step 5 of 5 · Ready</span>
              <h1 className="boot-title">Your Growth OS is live.</h1>
              <p className="boot-sub">Here's what just happened behind the scenes.</p>
              <ul className="boot-checklist">
                {['LinkedIn connected securely', `ICP calibrated for ${role.toLowerCase()}s`, `Voice tuned: ${voices.find(v => v.key === voice).t}`, `${outbound && inbound ? 'Both engines' : outbound ? 'Outbound engine' : 'Inbound engine'} online`].map((c, i) => (
                  <motion.li key={c} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.15 }}>
                    <CheckCircle2 size={16} color="var(--accent)" /> {c}
                  </motion.li>
                ))}
              </ul>
              <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="btn btn-primary" onClick={() => navigate('/app')}>
                Enter Dashboard <ArrowRight size={14} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Eye, EyeOff, CheckCircle2 } from 'lucide-react'
import Logo from '../../components/Logo.jsx'
import './auth.css'

export default function Signup() {
  const [showPwd, setShowPwd] = useState(false)
  const [pwd, setPwd] = useState('')
  const navigate = useNavigate()
  const strength = Math.min(4, Math.floor(pwd.length / 3))

  function handleSubmit(e) {
    e.preventDefault()
    navigate('/onboarding')
  }

  return (
    <div className="auth-screen">
      <div className="auth-panel">
        <Link className="auth-back btn btn-ghost btn-sm" to="/"><ArrowLeft size={14} /> Back to site</Link>
        <motion.div className="auth-panel-form" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 0.84, 0.44, 1] }}>
          <div className="auth-logo"><Logo /></div>
          <h1>Start your Growth OS.</h1>
          <p className="sub">14-day free trial. No credit card required.</p>

          <div className="auth-social">
            <button type="button"><svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.85A11 11 0 0012 23z"/><path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 015.5 12c0-.73.13-1.43.34-2.09V7.06H2.18A11 11 0 001 12c0 1.77.43 3.45 1.18 4.94l3.66-2.85z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a11 11 0 00-9.82 6.06l3.66 2.85C6.71 7.31 9.14 5.38 12 5.38z"/></svg> Continue with Google</button>
            <button type="button"><svg width="15" height="15" viewBox="0 0 24 24" fill="#0A66C2"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.24H4.8V23H.22V8.24zM8.6 8.24h4.38v2.02h.06c.61-1.15 2.1-2.36 4.33-2.36 4.63 0 5.49 3.05 5.49 7.02V23h-4.57v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.65 1.8-2.65 3.65V23H8.6V8.24z"/></svg> Continue with LinkedIn</button>
          </div>
          <div className="auth-divider">or with email</div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-field"><label>First name</label><input type="text" placeholder="Jane" required /></div>
              <div className="form-field"><label>Last name</label><input type="text" placeholder="Doe" required /></div>
            </div>
            <div className="form-field">
              <label>Work email</label>
              <input type="email" placeholder="you@company.com" required />
            </div>
            <div className="form-field">
              <label>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPwd ? 'text' : 'password'} value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="Create a password" required style={{ width: '100%' }} />
                <button type="button" onClick={() => setShowPwd(!showPwd)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }}>
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="pwd-strength">{[0, 1, 2, 3].map(i => <i key={i} className={strength > i ? 'on' : ''}></i>)}</div>
            </div>
            <button className="btn btn-primary btn-block" type="submit">Create account <ArrowRight className="btn-arrow" size={14} /></button>
          </form>

          <p className="auth-foot">Already have an account? <Link to="/login">Log in</Link></p>
          <p className="auth-terms">By continuing you agree to Linkziy's <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.</p>
        </motion.div>
      </div>

      <div className="auth-visual">
        <motion.div className="auth-visual-quote" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <span className="stars">★★★★★</span>
          <p>"We went from 12% to 42% reply rate in our first month."</p>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)' }}>Sarah Holt — Founder, B2B SaaS</div>
          <ul className="engine-list" style={{ marginTop: 28 }}>
            <li><CheckCircle2 size={16} color="var(--accent)" />No credit card required</li>
            <li><CheckCircle2 size={16} color="var(--accent)" />Full access to the Pro plan for 14 days</li>
            <li><CheckCircle2 size={16} color="var(--accent)" />Cancel anytime, in two clicks</li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}

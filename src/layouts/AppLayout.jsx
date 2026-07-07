import { useState } from 'react'
import { NavLink, Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, Workflow, Inbox as InboxIcon, CalendarClock, BarChart3,
  UsersRound, Settings, Search, Bell, Menu, X, ChevronDown, LogOut
} from 'lucide-react'
import Logo from '../components/Logo.jsx'
import './app-layout.css'

const navItems = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/leads', label: 'Leads', icon: Users },
  { to: '/app/sequences', label: 'Sequences', icon: Workflow },
  { to: '/app/inbox', label: 'Inbox', icon: InboxIcon },
  { to: '/app/content', label: 'Content', icon: CalendarClock },
  { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/app/team', label: 'Team', icon: UsersRound },
  { to: '/app/settings', label: 'Settings', icon: Settings },
]

const accounts = [
  { name: 'Jane Doe (You)', status: 'Active' },
  { name: 'Client — Acme Inc', status: 'Active' },
  { name: 'Client — Folio', status: 'Warming up' },
]

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="app-shell">
      <div className="bg-glow" />

      <AnimatePresence>
        {sidebarOpen && <motion.div onClick={() => setSidebarOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 50 }} />}
      </AnimatePresence>

      <aside className={`app-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="app-sidebar-top" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/app"><Logo size={26} /></Link>
          <button className="mobile-app-toggle app-icon-btn" onClick={() => setSidebarOpen(false)}><X size={16} /></button>
        </div>
        <nav className="app-nav">
          <span className="app-nav-section-label">Workspace</span>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `app-nav-link ${isActive ? 'active' : ''}`}>
              <item.icon size={17} /> {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="app-accounts">
          <div className="lbl">LinkedIn Accounts</div>
          {accounts.map((a) => (
            <div className="app-account-row" key={a.name}>
              <div className="avatar" style={{ width: 26, height: 26, fontSize: 10 }}>{a.name.split(' ').map(w => w[0]).slice(0, 2).join('')}</div>
              <div className="info"><div className="n">{a.name}</div><div className="s">{a.status}</div></div>
              <div className="dot" style={{ background: a.status === 'Active' ? 'var(--success)' : 'var(--warn)' }}></div>
            </div>
          ))}
        </div>
      </aside>

      <div className="app-main">
        <header className="app-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button className="mobile-app-toggle app-icon-btn" onClick={() => setSidebarOpen(true)}><Menu size={16} /></button>
            <div className="app-search">
              <Search size={15} />
              <input placeholder="Search leads, sequences, posts..." />
            </div>
          </div>
          <div className="app-topbar-right">
            <button className="app-icon-btn"><Bell size={16} /><span className="badge-dot"></span></button>
            <div style={{ position: 'relative' }}>
              <div className="app-user" onClick={() => setUserMenu(!userMenu)}>
                <div className="avatar" style={{ width: 30, height: 30, fontSize: 11 }}>JD</div>
                <div><div className="n">Jane Doe</div><div className="r">Pro plan</div></div>
                <ChevronDown size={14} color="var(--text-dim)" />
              </div>
              <AnimatePresence>
                {userMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                    style={{ position: 'absolute', right: 0, top: 'calc(100% + 8px)', width: 200, background: 'var(--surface-2)', border: '1px solid var(--border-strong)', borderRadius: 14, padding: 8, boxShadow: '0 20px 50px -15px rgba(0,0,0,0.8)' }}
                  >
                    <Link to="/app/settings" className="app-nav-link" style={{ color: 'var(--text-muted)' }} onClick={() => setUserMenu(false)}><Settings size={15} /> Settings</Link>
                    <button className="app-nav-link" style={{ width: '100%', color: 'var(--danger)' }} onClick={() => navigate('/login')}><LogOut size={15} /> Log out</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            className="app-content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 0.84, 0.44, 1] }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  )
}

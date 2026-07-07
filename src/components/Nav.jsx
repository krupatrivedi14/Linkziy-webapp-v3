import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, X, ArrowRight, Boxes, Compass, BookOpen, DollarSign, Sparkles, Megaphone } from 'lucide-react'
import Logo from './Logo.jsx'
import { productMenu, solutionsMenu, resourcesMenu } from '../data/navData.js'
import './nav.css'

const easeOut = [0.16, 0.84, 0.44, 1]

function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null
  return (
    <div className="announce-bar">
      <Sparkles size={13} />
      <span>Introducing Voice Messages: AI-cloned voice notes at outbound scale. <Link to="/product#voice">Learn more →</Link></span>
      <button className="close-x" onClick={() => setVisible(false)}><X size={14} /></button>
    </div>
  )
}

function MegaMenu({ children, width = 640 }) {
  return (
    <motion.div
      className="mega"
      style={{ width }}
      initial={{ opacity: 0, y: 8, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: 8, x: '-50%' }}
      transition={{ duration: 0.18, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mmSection, setMmSection] = useState(null)
  const ref = useRef(null)
  const location = useLocation()

  useEffect(() => { setOpen(null); setMobileOpen(false) }, [location])

  useEffect(() => {
    function onClick(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(null) }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <>
      <AnnouncementBar />
      <header className="nav">
        <div className="nav-inner" ref={ref}>
          <Link to="/"><Logo /></Link>

          <nav className="nav-menu">
            <div className={`nav-item ${open === 'product' ? 'open' : ''}`}>
              <button className="nav-link-btn" onClick={() => setOpen(open === 'product' ? null : 'product')}>
                <Boxes size={13} /> Product <ChevronDown size={11} />
              </button>
              <AnimatePresence>
                {open === 'product' && (
                  <MegaMenu width={660}>
                    <div>
                      <span className="mega-col-label">Outreach</span>
                      {productMenu.outreach.map(item => (
                        <Link className="mega-link" to={item.href} key={item.t}>
                          <span className="t">{item.t}{item.badge && <span className="new">{item.badge}</span>}</span>
                          <span className="d">{item.d}</span>
                        </Link>
                      ))}
                    </div>
                    <div>
                      <span className="mega-col-label">Content Creation</span>
                      {productMenu.content.map(item => (
                        <Link className="mega-link" to={item.href} key={item.t}>
                          <span className="t">{item.t}{item.badge && <span className="new">{item.badge}</span>}</span>
                          <span className="d">{item.d}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="mega-feature">
                      <div><div className="t">The full Linkziy tour</div><div className="d">A 2-min interactive walkthrough of the Growth OS</div></div>
                      <Link className="go" to="/product#demo">Watch demo →</Link>
                    </div>
                  </MegaMenu>
                )}
              </AnimatePresence>
            </div>

            <div className={`nav-item ${open === 'solutions' ? 'open' : ''}`}>
              <button className="nav-link-btn" onClick={() => setOpen(open === 'solutions' ? null : 'solutions')}>
                <Compass size={13} /> Solutions <ChevronDown size={11} />
              </button>
              <AnimatePresence>
                {open === 'solutions' && (
                  <MegaMenu width={470}>
                    <div>
                      <span className="mega-col-label">By role</span>
                      {solutionsMenu.role.map(item => (
                        <Link className="mega-link" to={item.href} key={item.t}>
                          <span className="t">{item.t}</span><span className="d">{item.d}</span>
                        </Link>
                      ))}
                    </div>
                    <div>
                      <span className="mega-col-label">By industry</span>
                      {solutionsMenu.industry.map(item => (
                        <Link className="mega-link" to={item.href} key={item.t}>
                          <span className="t">{item.t}</span><span className="d">{item.d}</span>
                        </Link>
                      ))}
                    </div>
                  </MegaMenu>
                )}
              </AnimatePresence>
            </div>

            <div className={`nav-item ${open === 'resources' ? 'open' : ''}`}>
              <button className="nav-link-btn" onClick={() => setOpen(open === 'resources' ? null : 'resources')}>
                <BookOpen size={13} /> Resources <ChevronDown size={11} />
              </button>
              <AnimatePresence>
                {open === 'resources' && (
                  <MegaMenu width={660}>
                    <div>
                      <span className="mega-col-label">Learn</span>
                      {resourcesMenu.learn.map(item => (
                        <Link className="mega-link" to={item.href} key={item.t}>
                          <span className="t">{item.t}</span><span className="d">{item.d}</span>
                        </Link>
                      ))}
                    </div>
                    <div>
                      <span className="mega-col-label">Company</span>
                      {resourcesMenu.company.map(item => (
                        <Link className="mega-link" to={item.href} key={item.t}>
                          <span className="t">{item.t}</span><span className="d">{item.d}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="mega-feature">
                      <div><div className="t">LinkedIn Automation in 2026</div><div className="d">Our latest playbook, what works, what gets you banned</div></div>
                      <Link className="go" to="/resources">Read now →</Link>
                    </div>
                  </MegaMenu>
                )}
              </AnimatePresence>
            </div>

            <Link className="nav-link-btn" to="/pricing"><DollarSign size={13} /> Pricing</Link>
          </nav>

          <div className="nav-right">
            <Link className="nav-cta-login" to="/login">Log in</Link>
            <Link className="btn btn-primary" to="/signup">Start Free Trial <ArrowRight className="btn-arrow" size={14} /></Link>
            <button className="hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="mobile-menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.3, ease: easeOut }}>
            <div className="mm-top">
              <Logo />
              <button className="mm-close" onClick={() => setMobileOpen(false)}><X size={18} /></button>
            </div>
            {[
              { key: 'product', label: 'Product', items: [...productMenu.outreach.slice(0, 4), ...productMenu.content.slice(0, 2)] },
              { key: 'solutions', label: 'Solutions', items: solutionsMenu.role },
              { key: 'resources', label: 'Resources', items: resourcesMenu.learn },
            ].map(sec => (
              <div className="mm-section" key={sec.key}>
                <button className="mm-section-title" onClick={() => setMmSection(mmSection === sec.key ? null : sec.key)}>
                  {sec.label} <span>{mmSection === sec.key ? '−' : '+'}</span>
                </button>
                {mmSection === sec.key && (
                  <div className="mm-section-body">
                    {sec.items.map(item => <Link key={item.t} to={item.href}>{item.t}</Link>)}
                  </div>
                )}
              </div>
            ))}
            <Link to="/pricing" style={{ display: 'block', padding: '16px 4px', fontSize: 17, fontWeight: 600, borderBottom: '1px solid var(--border)' }}>Pricing</Link>
            <div className="mm-ctas">
              <Link className="btn btn-ghost btn-block" to="/login">Log in</Link>
              <Link className="btn btn-primary btn-block" to="/signup">Start Free Trial</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

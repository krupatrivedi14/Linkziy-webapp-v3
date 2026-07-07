import { Link } from 'react-router-dom'
import { Linkedin, Twitter, Youtube } from 'lucide-react'
import Logo from './Logo.jsx'
import './footer.css'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link to="/"><Logo /></Link>
            <p>Linkziy is the Operating System for LinkedIn Growth — outbound prospecting and inbound content publishing from one intelligent dashboard.</p>
            <div className="foot-news">
              <div className="t">Friday LinkedIn Digest</div>
              <div className="d">5 LinkedIn moves that worked this week. Free.</div>
              <form onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="you@company.com" />
                <button>Subscribe</button>
              </form>
            </div>
            <div className="foot-social">
              <a href="#" aria-label="LinkedIn"><Linkedin size={15} /></a>
              <a href="#" aria-label="X"><Twitter size={14} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={15} /></a>
            </div>
          </div>
          <div className="foot-col">
            <h5>Outreach</h5>
            <Link to="/product#data-collection">Data Collection</Link>
            <Link to="/product#enrichment">Lead Enrichment</Link>
            <Link to="/product#warmup">Lead Warmup</Link>
            <Link to="/product#sequences">AI Sequences</Link>
            <Link to="/product#automation">LinkedIn Automation</Link>
            <Link to="/product#auto-reply">Auto-reply (AI)</Link>
          </div>
          <div className="foot-col">
            <h5>Content</h5>
            <Link to="/product#branding">Personal Branding</Link>
            <Link to="/product#ai-writer">AI Content Writer</Link>
            <Link to="/product#scheduler">Content Scheduler</Link>
            <Link to="/product#hooks">Viral Hook Library</Link>
            <Link to="/product#brand-voice">Brand Voice Rules</Link>
          </div>
          <div className="foot-col">
            <h5>Platform</h5>
            <Link to="/app/inbox">Unified Inbox</Link>
            <Link to="/app">Multi-Account</Link>
            <Link to="/app/team">Team Workspace</Link>
            <Link to="/app/analytics">Analytics</Link>
          </div>
          <div className="foot-col">
            <h5>Solutions</h5>
            <Link to="/solutions?role=founders">For Founders</Link>
            <Link to="/solutions?role=agencies">For Agencies</Link>
            <Link to="/solutions?role=sales">For Sales Teams</Link>
            <Link to="/solutions?role=recruiters">For Recruiters</Link>
            <Link to="/solutions?industry=saas">For SaaS</Link>
          </div>
          <div className="foot-col">
            <h5>Company</h5>
            <Link to="/about">About</Link>
            <Link to="/resources">Blog</Link>
            <Link to="/resources#compare">Compare Linkziy</Link>
            <Link to="/about#careers">Careers</Link>
            <Link to="/security">Security</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© 2026 Linkziy. Built for LinkedIn growth.</p>
          <div className="foot-legal">
            <Link to="/security">Privacy</Link>
            <Link to="/security">Terms</Link>
            <Link to="/security">DPA</Link>
            <Link to="/security">Cookies</Link>
            <Link to="/security">GDPR</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { Routes, Route, Navigate } from 'react-router-dom'
import MarketingLayout from './layouts/MarketingLayout.jsx'
import AppLayout from './layouts/AppLayout.jsx'

import Home from './pages/marketing/Home.jsx'
import Product from './pages/marketing/Product.jsx'
import Solutions from './pages/marketing/Solutions.jsx'
import Pricing from './pages/marketing/Pricing.jsx'
import Resources from './pages/marketing/Resources.jsx'
import About from './pages/marketing/About.jsx'
import Contact from './pages/marketing/Contact.jsx'
import Security from './pages/marketing/Security.jsx'

import Login from './pages/auth/Login.jsx'
import Signup from './pages/auth/Signup.jsx'
import Onboarding from './pages/onboarding/Onboarding.jsx'

import Dashboard from './pages/app/Dashboard.jsx'
import Leads from './pages/app/Leads.jsx'
import Sequences from './pages/app/Sequences.jsx'
import Inbox from './pages/app/Inbox.jsx'
import Content from './pages/app/Content.jsx'
import Analytics from './pages/app/Analytics.jsx'
import Team from './pages/app/Team.jsx'
import Settings from './pages/app/Settings.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/security" element={<Security />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/onboarding" element={<Onboarding />} />

      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="leads" element={<Leads />} />
        <Route path="sequences" element={<Sequences />} />
        <Route path="inbox" element={<Inbox />} />
        <Route path="content" element={<Content />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="team" element={<Team />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

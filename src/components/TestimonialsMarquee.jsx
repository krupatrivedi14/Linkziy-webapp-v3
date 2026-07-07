import { testimonials } from '../data/content.js'

function Card({ t }) {
  if (t.type === 'tweet') {
    return (
      <div className="t-card tweet">
        <div className="t-top"><span className="handle">{t.name} · {t.handle}</span><span className="metric">{t.metric}</span></div>
        <p>{t.text}</p>
        <div className="t-role">{t.role}</div>
      </div>
    )
  }
  return (
    <div className="t-card">
      <p>"{t.text}"</p>
      <div className="t-person">
        <div className="avatar t-avatar">{t.initials}</div>
        <div><div className="t-name">{t.name}</div><div className="t-role">{t.role}</div></div>
      </div>
    </div>
  )
}

export default function TestimonialsMarquee() {
  const row1 = [...testimonials, ...testimonials]
  const row2 = [...testimonials.slice().reverse(), ...testimonials.slice().reverse()]
  return (
    <div className="t-wrap">
      <div className="t-row r1">{row1.map((t, i) => <Card t={t} key={'r1' + i} />)}</div>
      <div className="t-row r2">{row2.map((t, i) => <Card t={t} key={'r2' + i} />)}</div>
    </div>
  )
}

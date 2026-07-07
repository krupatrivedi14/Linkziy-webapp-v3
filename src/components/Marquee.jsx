import { logos } from '../data/content.js'

export default function Marquee() {
  return (
    <section className="marquee-section">
      <div className="wrap">
        <div className="marquee-label">Trusted by operators — founders, agencies and B2B teams scaling on LinkedIn</div>
        <div className="marquee-track-wrap">
          <div className="marquee-track">
            {[...logos, ...logos].map((l, i) => <span key={i}>{l}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

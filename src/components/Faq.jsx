import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'

export default function Faq({ items }) {
  const [openIdx, setOpenIdx] = useState(null)
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div className={`faq-item ${openIdx === i ? 'open' : ''}`} key={item.q}>
          <button className="faq-q" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
            {item.q} <Plus size={16} />
          </button>
          <AnimatePresence initial={false}>
            {openIdx === i && (
              <motion.div
                className="faq-a"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 0.84, 0.44, 1] }}
              >
                <p>{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

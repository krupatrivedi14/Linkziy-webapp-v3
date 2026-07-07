import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 24, duration = 0.6, className = '', as = 'div', ...props }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration, delay, ease: [0.16, 0.84, 0.44, 1] }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  )
}

export function Stagger({ children, className = '', gap = 0.08, ...props }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ staggerChildren: gap }}
      variants={{ hidden: {}, show: {} }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '', y = 20, ...props }) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 0.84, 0.44, 1] } } }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

import { motion } from 'motion/react'
import { waUrl } from '../lib.js'
import { WhatsAppIcon } from './ui.jsx'

export default function WhatsAppFloat() {
  return (
    <motion.a
      className="wa-float"
      href={waUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
    >
      <WhatsAppIcon width="24" height="24" />
    </motion.a>
  )
}

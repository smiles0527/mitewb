import { motion } from 'framer-motion'

export default function Challenge() {
  return (
    <motion.section
      id="challenge"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-20 sm:py-28 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Challenge content goes here */}
      </div>
    </motion.section>
  )
}

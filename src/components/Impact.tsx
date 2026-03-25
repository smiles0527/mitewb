import { motion } from 'framer-motion'

export default function Impact() {
  return (
    <motion.section
      id="impact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-20 sm:py-28 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Impact content goes here */}
      </div>
    </motion.section>
  )
}

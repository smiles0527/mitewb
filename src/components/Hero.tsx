import { motion } from 'framer-motion'

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
}

export default function Hero() {
  return (
    <header className="mb-24 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
      <motion.div
        className="md:col-span-8"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.p variants={fade} custom={0} className="font-label text-tertiary text-sm tracking-[0.3em] uppercase mb-4">
          Organization Name // Event Year
        </motion.p>
        <motion.h1 variants={fade} custom={1} className="font-headline text-6xl md:text-8xl text-on-surface font-bold leading-none mb-8">
          Project Title
        </motion.h1>
        <motion.p variants={fade} custom={2} className="font-body text-on-surface-variant text-xl max-w-2xl leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </motion.p>
      </motion.div>

      <motion.div
        className="md:col-span-4 flex flex-col justify-end items-start md:items-end"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <div className="bg-surface-container p-6 w-full max-w-sm">
          <div className="flex justify-between mb-2">
            <span className="font-label text-xs text-on-surface-variant uppercase">Category</span>
            <span className="font-label text-xs text-tertiary">Placeholder</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="font-label text-xs text-on-surface-variant uppercase">Detail</span>
            <span className="font-label text-xs text-primary">Lorem Ipsum</span>
          </div>
          <div className="flex justify-between">
            <span className="font-label text-xs text-on-surface-variant uppercase">Location</span>
            <span className="font-label text-xs text-primary">City, Country</span>
          </div>
        </div>
      </motion.div>
    </header>
  )
}

import { motion } from 'framer-motion'

const sectionFade = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

const metrics = [
  { label: 'Metric Alpha', target: '< 00%', baseline: '00–00%', icon: 'water_drop', desc: 'Placeholder description for this metric target' },
  { label: 'Metric Beta', target: '< 0%', baseline: '00–00%', icon: 'monitor_weight', desc: 'Placeholder description for this metric target' },
  { label: 'Metric Gamma', target: '< 0%', baseline: '00–00%', icon: 'bug_report', desc: 'Placeholder description for this metric target' },
  { label: 'Metric Delta', target: '0–00 mo', baseline: '0–0 mo', icon: 'schedule', desc: 'Placeholder description for this metric target' },
  { label: 'Metric Epsilon', target: '100%', baseline: '~0%', icon: 'speed', desc: 'Placeholder description for this metric target' },
]

const impacts = [
  {
    category: 'Category One',
    icon: 'restaurant',
    points: [
      'Lorem ipsum dolor sit amet consectetur adipiscing elit',
      'Praesent commodo cursus magna vel scelerisque nisl',
      'Donec sed odio dui nulla vitae elit libero pharetra',
    ],
  },
  {
    category: 'Category Two',
    icon: 'health_and_safety',
    points: [
      'Vestibulum id ligula porta felis euismod semper',
      'Cras justo odio dapibus ut facilisis in egestas',
      'Integer posuere erat a ante venenatis dapibus',
    ],
  },
  {
    category: 'Category Three',
    icon: 'payments',
    points: [
      'Fusce dapibus tellus ac cursus commodo tortor mauris',
      'Curabitur blandit tempus porttitor nullam quis risus',
      'Vivamus sagittis lacus vel augue laoreet rutrum',
    ],
  },
  {
    category: 'Category Four',
    icon: 'eco',
    points: [
      'Etiam porta sem malesuada magna mollis euismod',
      'Duis mollis est non commodo luctus nisi erat porttitor',
      'Morbi leo risus porta ac consectetur vestibulum at eros',
    ],
  },
]

export default function Impact() {
  return (
    <motion.section
      id="impact"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-100px' }}
      variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      className="mb-32"
    >
      <motion.div variants={sectionFade} className="mb-16">
        <p className="font-label text-tertiary text-sm tracking-[0.3em] uppercase mb-4">Projected Impact</p>
        <h2 className="font-headline text-5xl md:text-6xl text-on-surface mb-4">Impact Headline</h2>
        <p className="font-body text-on-surface-variant text-lg max-w-3xl leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
        </p>
      </motion.div>

      {/* Metric Targets */}
      <div className="grid grid-cols-12 gap-4 mb-16">
        {metrics.map((m) => (
          <motion.div
            key={m.label}
            variants={sectionFade}
            className="col-span-12 sm:col-span-6 lg:col-span-4 xl:col-span-12/5 bg-surface-container p-6 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-tertiary text-xl">{m.icon}</span>
              <span className="font-label text-xs text-on-surface-variant uppercase tracking-widest">{m.label}</span>
            </div>
            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-label text-3xl text-tertiary">{m.target}</span>
              <span className="font-body text-xs text-error line-through">{m.baseline}</span>
            </div>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed mt-auto">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Impact Categories */}
      <div className="grid grid-cols-12 gap-4">
        {impacts.map((cat) => (
          <motion.div
            key={cat.category}
            variants={sectionFade}
            className="col-span-12 md:col-span-6 bg-surface-container p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-tertiary">{cat.icon}</span>
              <h3 className="font-headline text-xl text-on-surface">{cat.category}</h3>
            </div>
            <ul className="space-y-3">
              {cat.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-on-surface-variant leading-relaxed">
                  <span className="text-tertiary mt-0.5 flex-shrink-0">
                    <span className="material-symbols-outlined text-sm">check</span>
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}

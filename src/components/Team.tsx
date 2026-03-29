import { motion } from 'framer-motion'

const sectionFade = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

const members = [
  { name: 'Team Member', role: 'Role One', icon: 'engineering' },
  { name: 'Team Member', role: 'Role Two', icon: 'thermostat' },
  { name: 'Team Member', role: 'Role Three', icon: 'agriculture' },
  { name: 'Team Member', role: 'Role Four', icon: 'memory' },
  { name: 'Team Member', role: 'Role Five', icon: 'diversity_3' },
  { name: 'Team Member', role: 'Role Six', icon: 'analytics' },
]

export default function Team() {
  return (
    <motion.section
      id="team"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-100px' }}
      variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      className="mb-32"
    >
      <motion.div variants={sectionFade} className="mb-16">
        <p className="font-label text-tertiary text-sm tracking-[0.3em] uppercase mb-4">Our Team</p>
        <h2 className="font-headline text-5xl md:text-6xl text-on-surface mb-4">Team Headline</h2>
        <p className="font-body text-on-surface-variant text-lg max-w-3xl leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna.
        </p>
      </motion.div>

      <div className="grid grid-cols-12 gap-4">
        {members.map((m, i) => (
          <motion.div
            key={i}
            variants={sectionFade}
            className="col-span-12 sm:col-span-6 lg:col-span-4 bg-surface-container p-8 flex flex-col items-start"
          >
            <div className="w-12 h-12 bg-surface-container-high flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-tertiary">{m.icon}</span>
            </div>
            <h3 className="font-headline text-lg text-on-surface mb-1">{m.name}</h3>
            <p className="font-label text-xs text-tertiary uppercase tracking-widest">{m.role}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}

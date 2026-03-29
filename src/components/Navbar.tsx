import { useState } from 'react'
import { motion } from 'framer-motion'

const links = [
  { label: 'Challenge', href: '#challenge' },
  { label: 'Solution', href: '#solution' },
  { label: 'Implementation', href: '#implementation' },
  { label: 'Impact', href: '#impact' },
  { label: 'Team', href: '#team' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-surface"
    >
      <div className="flex justify-between items-center w-full px-6 sm:px-12 py-4 max-w-[1920px] mx-auto">
        <div className="flex items-center gap-12">
          <a href="#" className="font-serif text-xl font-bold tracking-tighter uppercase text-on-surface">
            Project Title
          </a>
          <div className="hidden gap-8 md:flex">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                className={
                  i === 0
                    ? 'text-tertiary font-label font-bold border-l-2 border-tertiary pl-2 hover:bg-surface-variant transition-colors duration-150'
                    : 'text-secondary font-mono text-xs uppercase tracking-widest hover:bg-surface-variant transition-colors duration-150 px-2 py-1'
                }
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-xs tracking-widest uppercase sm:inline font-label text-on-surface-variant">
            Placeholder 2026
          </span>
          <button
            className="p-2 transition-colors md:hidden material-symbols-outlined text-primary hover:text-on-surface"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? 'close' : 'menu'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-6 pb-6 md:hidden bg-surface-container"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm uppercase transition-colors border-b font-label text-on-surface-variant hover:text-tertiary border-outline-variant/10"
            >
              {l.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}

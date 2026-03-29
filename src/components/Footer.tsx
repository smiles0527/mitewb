import { motion } from 'framer-motion'

const sources = [
  { label: 'Source One', href: '#' },
  { label: 'Source Two', href: '#' },
  { label: 'Source Three', href: '#' },
  { label: 'Source Four', href: '#' },
]

const navLinks = ['challenge', 'solution', 'implementation', 'impact', 'team']

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="border-t border-outline-variant pt-16 pb-8"
    >
      <div className="grid grid-cols-12 gap-8 mb-16">
        <div className="col-span-12 md:col-span-4">
          <h3 className="font-headline text-2xl text-on-surface mb-2">Project Title</h3>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna.
          </p>
          <p className="font-label text-xs text-tertiary uppercase tracking-widest mt-4">
            Organization 2026
          </p>
        </div>

        <div className="col-span-6 md:col-span-2">
          <h4 className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-4">Sections</h4>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  className="font-body text-sm text-on-surface-variant hover:text-tertiary transition-colors capitalize"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-6 md:col-span-3">
          <h4 className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-4">Key Sources</h4>
          <ul className="space-y-2">
            {sources.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="font-body text-sm text-on-surface-variant hover:text-tertiary transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 md:col-span-3">
          <h4 className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-4">Competition</h4>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed">
            Detail One — Placeholder
          </p>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed">
            Detail Two — Placeholder
          </p>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed mt-2">
            Detail Three — Placeholder
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-outline-variant">
        <p className="font-body text-xs text-on-surface-variant">
          &copy; {new Date().getFullYear()} Project Title — Organization Name
        </p>
        <p className="font-label text-xs text-on-surface-variant tracking-wider uppercase">
          Event Name 2026
        </p>
      </div>
    </motion.footer>
  )
}

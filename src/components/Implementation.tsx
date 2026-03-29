import { motion } from 'framer-motion'

const sectionFade = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

const phases = [
  {
    num: '01',
    title: 'Phase One Title',
    duration: 'Months 1–2',
    items: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      'Praesent commodo cursus magna vel scelerisque nisl',
      'Donec sed odio dui nulla vitae elit libero',
      'Nullam id dolor id nibh ultricies vehicula',
      'Aenean lacinia bibendum nulla sed consectetur',
    ],
  },
  {
    num: '02',
    title: 'Phase Two Title',
    duration: 'Months 2–4',
    items: [
      'Vestibulum id ligula porta felis euismod semper',
      'Cras justo odio dapibus ut facilisis in',
      'Integer posuere erat a ante venenatis dapibus',
      'Maecenas faucibus mollis interdum sed posuere',
    ],
  },
  {
    num: '03',
    title: 'Phase Three Title',
    duration: 'Months 4–8',
    items: [
      'Fusce dapibus tellus ac cursus commodo tortor',
      'Curabitur blandit tempus porttitor nullam quis risus',
      'Vivamus sagittis lacus vel augue laoreet rutrum',
      'Morbi leo risus porta ac consectetur vestibulum',
    ],
  },
  {
    num: '04',
    title: 'Phase Four Title',
    duration: 'Months 8–12',
    items: [
      'Etiam porta sem malesuada magna mollis euismod',
      'Duis mollis est non commodo luctus nisi erat',
      'Cum sociis natoque penatibus et magnis dis',
      'Nulla vitae elit libero a pharetra augue',
      'Donec ullamcorper nulla non metus auctor fringilla',
    ],
  },
]

export default function Implementation() {
  return (
    <motion.section
      id="implementation"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-100px' }}
      variants={{ show: { transition: { staggerChildren: 0.15 } } }}
      className="mb-32"
    >
      <motion.div variants={sectionFade} className="mb-16">
        <p className="font-label text-tertiary text-sm tracking-[0.3em] uppercase mb-4">Implementation Plan</p>
        <h2 className="mb-4 text-5xl font-headline md:text-6xl text-on-surface">Implementation Headline</h2>
        <p className="max-w-3xl text-lg leading-relaxed font-body text-on-surface-variant">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna.
        </p>
      </motion.div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-3">
          <motion.aside variants={sectionFade} className="sticky top-32">
            <h3 className="mb-8 text-xs tracking-widest uppercase font-label text-tertiary">Phase Registry</h3>
            <ul className="flex flex-col gap-6">
              {phases.map((p, i) => (
                <li key={p.num} className="flex items-center gap-4 cursor-pointer group">
                  <span className={`w-6 h-px ${i === 0 ? 'bg-tertiary' : 'bg-outline-variant'}`} />
                  <span className={`font-label text-sm uppercase ${i === 0 ? 'text-on-surface' : 'text-on-surface-variant'} group-hover:text-tertiary transition-colors`}>
                    Phase {p.num}
                  </span>
                </li>
              ))}
            </ul>

            <div className="p-6 mt-12 border-l-4 bg-surface-container-low border-tertiary">
              <p className="mb-2 text-xs uppercase font-label text-on-surface-variant">Total Cost</p>
              <span className="text-2xl font-label text-tertiary">$000–000</span>
              <p className="mt-2 text-xs leading-relaxed font-body text-on-surface-variant">
                Brief cost summary placeholder text goes here.
              </p>
            </div>
          </motion.aside>
        </div>

        <div className="col-span-12 space-y-8 lg:col-span-9">
          {phases.map((p) => (
            <motion.div
              key={p.num}
              variants={sectionFade}
              className="relative p-8 overflow-hidden bg-surface-container md:p-12"
            >
              <div className="absolute top-0 right-0 p-6">
                <span className="text-5xl select-none font-label opacity-10 text-on-surface">{p.num}</span>
              </div>
              <div className="flex flex-col gap-6 mb-6 md:flex-row md:items-start">
                <div>
                  <h3 className="mb-1 text-2xl font-headline text-on-surface">{p.title}</h3>
                  <span className="text-xs tracking-widest uppercase font-label text-tertiary">{p.duration}</span>
                </div>
              </div>
              <ul className="space-y-3">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-on-surface-variant">
                    <span className="text-tertiary mt-0.5 flex-shrink-0">
                      <span className="text-sm material-symbols-outlined">chevron_right</span>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

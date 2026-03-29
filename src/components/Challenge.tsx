import { motion } from 'framer-motion'

const sectionFade = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export default function Challenge() {
  return (
    <motion.section
      id="challenge"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-100px' }}
      variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      className="grid grid-cols-12 gap-px bg-outline-variant/10 mb-24"
    >
      {/* Large focus card */}
      <motion.div variants={sectionFade} className="col-span-12 lg:col-span-7 bg-surface-container p-12 flex flex-col justify-between min-h-[500px]">
        <div>
          <p className="font-label text-tertiary text-xs uppercase tracking-widest mb-4">The Challenge</p>
          <h2 className="font-headline text-4xl mb-6">Section Headline Goes Here</h2>
          <p className="font-body text-on-surface-variant max-w-lg mb-6 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna,
            vel scelerisque nisl consectetur et. Donec sed odio dui. Nulla vitae elit libero,
            a pharetra augue. Nullam id dolor id nibh ultricies vehicula ut id elit.
          </p>
          <p className="font-body text-on-surface-variant max-w-lg leading-relaxed">
            Cras mattis consectetur purus sit amet fermentum. Fusce dapibus, tellus ac cursus commodo,
            tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.
          </p>
        </div>
        <div className="flex items-baseline gap-4 mt-8">
          <span className="font-label text-8xl text-tertiary font-bold tracking-tighter">00%</span>
          <span className="font-label text-2xl text-on-surface-variant uppercase">Key Metric Label</span>
        </div>
      </motion.div>

      {/* Image / visual card */}
      <motion.div variants={sectionFade} className="col-span-12 lg:col-span-5 bg-surface-container-low relative overflow-hidden min-h-[500px]">
        <div className="absolute inset-0 bg-gradient-to-br from-surface-container-highest to-surface opacity-80" />
        <div className="relative h-full flex flex-col justify-between p-12">
          <div>
            <h3 className="font-headline text-3xl text-on-surface mb-6">Secondary Headline</h3>
            <p className="font-body text-on-surface-variant text-sm leading-relaxed mb-6">
              Vestibulum id ligula porta felis euismod semper. Cras justo odio, dapibus ut facilisis.
              Integer posuere erat a ante venenatis dapibus posuere velit aliquet.
            </p>
            <div className="space-y-3 font-label text-sm">
              <div className="flex justify-between py-2 border-b border-outline-variant/10">
                <span className="text-on-surface-variant">Parameter A</span>
                <span className="text-on-surface">Value</span>
              </div>
              <div className="flex justify-between py-2 border-b border-outline-variant/10">
                <span className="text-on-surface-variant">Parameter B</span>
                <span className="text-on-surface">Value</span>
              </div>
              <div className="flex justify-between py-2 border-b border-outline-variant/10">
                <span className="text-on-surface-variant">Parameter C</span>
                <span className="text-error">Value</span>
              </div>
              <div className="flex justify-between py-2 border-b border-outline-variant/10">
                <span className="text-on-surface-variant">Target</span>
                <span className="text-tertiary">Value</span>
              </div>
            </div>
          </div>
          <div className="glass-panel p-4 mt-6">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-error" />
              <span className="font-label text-sm uppercase tracking-widest">Callout text goes here</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom metric cards */}
      <motion.div variants={sectionFade} className="col-span-12 md:col-span-4 bg-surface-container-high p-8 flex flex-col gap-4">
        <span className="font-label text-xs text-on-surface-variant uppercase">Metric One</span>
        <span className="font-label text-4xl text-primary font-bold">000+</span>
        <p className="font-body text-on-surface-variant text-xs leading-relaxed">
          Brief description of the first supporting metric goes here
        </p>
      </motion.div>
      <motion.div variants={sectionFade} className="col-span-12 md:col-span-4 bg-surface-container-high p-8 flex flex-col gap-4">
        <span className="font-label text-xs text-on-surface-variant uppercase">Metric Two</span>
        <span className="font-label text-4xl text-primary font-bold">0.0</span>
        <p className="font-body text-on-surface-variant text-xs leading-relaxed">
          Brief description of the second supporting metric goes here
        </p>
      </motion.div>
      <motion.div variants={sectionFade} className="col-span-12 md:col-span-4 bg-surface-container-high p-8 flex flex-col gap-4">
        <span className="font-label text-xs text-on-surface-variant uppercase">Metric Three</span>
        <span className="font-label text-4xl text-error font-bold">000×</span>
        <p className="font-body text-on-surface-variant text-xs leading-relaxed">
          Brief description of the third supporting metric goes here
        </p>
      </motion.div>
    </motion.section>
  )
}

import { motion } from 'framer-motion'

const sectionFade = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export default function Solution() {
  return (
    <motion.section
      id="solution"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-100px' }}
      variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-32"
    >
      {/* Section header */}
      <motion.div variants={sectionFade} className="col-span-12 mb-4">
        <p className="font-label text-tertiary text-sm tracking-[0.3em] uppercase mb-4">Our Solution</p>
        <h2 className="font-headline text-5xl md:text-6xl text-on-surface mb-4">Solution Headline Goes Here</h2>
        <p className="font-body text-on-surface-variant text-lg max-w-3xl leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Praesent commodo cursus magna, vel scelerisque nisl consectetur.
        </p>
      </motion.div>

      {/* Component 1: Chimney Solar Dryer */}
      <motion.div variants={sectionFade} className="md:col-span-7 bg-surface-container-low p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8">
          <span className="font-label text-6xl opacity-10 text-on-surface select-none">01</span>
        </div>
        <h3 className="font-headline text-4xl text-on-surface mb-8">Component One</h3>
        <div className="space-y-4 mb-12">
          <p className="font-body text-on-surface-variant leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sed diam eget risus
            varius blandit sit amet non magna. Donec ullamcorper nulla non metus auctor fringilla.
            Vestibulum id ligula porta felis euismod semper.
          </p>
          <p className="font-body text-on-surface-variant leading-relaxed">
            Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed
            consectetur. Nullam quis risus eget urna mollis ornare vel eu leo.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-high p-4 border-l-2 border-tertiary">
            <span className="block font-label text-xs text-on-surface-variant uppercase mb-1">Metric A</span>
            <span className="block font-label text-xl text-tertiary">$00–00</span>
          </div>
          <div className="bg-surface-container-high p-4 border-l-2 border-primary">
            <span className="block font-label text-xs text-on-surface-variant uppercase mb-1">Metric B</span>
            <span className="block font-label text-xl text-primary">0–0 units</span>
          </div>
        </div>
      </motion.div>

      {/* Component 2: Moisture Verification */}
      <motion.div variants={sectionFade} className="md:col-span-5 bg-surface-container p-12 border-l border-outline-variant/20 flex flex-col justify-between">
        <div>
          <div className="absolute top-0 right-0 p-8">
            <span className="font-label text-6xl opacity-10 text-on-surface select-none">02</span>
          </div>
          <span className="font-label text-tertiary text-xs uppercase tracking-widest block mb-4">Subtitle</span>
          <h3 className="font-headline text-3xl text-on-surface mb-6">Component Two</h3>
          <p className="font-body text-on-surface-variant leading-relaxed mb-6">
            Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh,
            ut fermentum massa justo sit amet risus. Sed posuere consectetur est at lobortis.
          </p>
          <div className="space-y-4 font-body text-sm text-on-surface-variant">
            <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
              <span>Detail A</span>
              <span className="font-label text-on-surface">Value</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
              <span>Detail B</span>
              <span className="font-label text-on-surface">Value</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
              <span>Detail C</span>
              <span className="font-label text-on-surface">Value</span>
            </div>
          </div>
        </div>
        <div className="mt-8 bg-surface-container-high p-6 border-l-2 border-error">
          <p className="font-label text-xs text-on-surface-variant uppercase mb-2">Callout Label</p>
          <p className="font-body text-on-surface-variant text-sm leading-relaxed">
            Placeholder description for the callout panel. Integer posuere erat a ante venenatis.
          </p>
        </div>
      </motion.div>

      {/* Component 3: PICS Bags — full width */}
      <motion.div variants={sectionFade} className="md:col-span-12 bg-surface-container-highest p-16 relative overflow-hidden">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
            <div className="mb-4">
              <span className="font-label text-6xl opacity-10 text-on-surface select-none">03</span>
            </div>
            <h3 className="font-headline text-5xl text-on-surface mb-8">Component Three</h3>
            <div className="space-y-4">
              <p className="font-body text-on-surface-variant leading-relaxed">
                Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.
                Donec id elit non mi porta gravida at eget metus. Maecenas faucibus mollis interdum.
              </p>
              <p className="font-body text-on-surface-variant leading-relaxed">
                Curabitur blandit tempus porttitor. Nullam quis risus eget urna mollis ornare vel eu leo.
                Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-2">
            <div className="bg-surface-container p-6 aspect-square flex flex-col justify-between">
              <span className="font-label text-[10px] text-on-surface-variant uppercase">Stat A</span>
              <div className="text-right">
                <span className="font-label text-4xl text-tertiary">&lt;0%</span>
                <span className="font-label text-xs text-on-surface-variant block">vs 00% baseline</span>
              </div>
            </div>
            <div className="bg-surface-container p-6 aspect-square flex flex-col justify-between">
              <span className="font-label text-[10px] text-on-surface-variant uppercase">Stat B</span>
              <div className="text-right">
                <span className="font-label text-4xl text-primary">$0–0</span>
                <span className="font-label text-xs text-on-surface-variant block">per unit</span>
              </div>
            </div>
            <div className="bg-surface-container p-6 aspect-square flex flex-col justify-between">
              <span className="font-label text-[10px] text-on-surface-variant uppercase">Stat C</span>
              <div className="text-right">
                <span className="font-label text-4xl text-tertiary">0+</span>
                <span className="font-label text-xs text-on-surface-variant block">units duration</span>
              </div>
            </div>
            <div className="bg-surface-container p-6 aspect-square flex flex-col justify-between">
              <span className="font-label text-[10px] text-on-surface-variant uppercase">Stat D</span>
              <div className="text-right">
                <span className="font-label text-4xl text-primary">0–00</span>
                <span className="font-label text-xs text-on-surface-variant block">units+</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Integration quote */}
      <motion.div variants={sectionFade} className="col-span-12 max-w-4xl mt-8">
        <h2 className="font-headline text-4xl text-on-surface border-l-4 border-tertiary pl-8 italic leading-snug">
          "Placeholder quote — lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Praesent commodo cursus magna."
        </h2>
      </motion.div>
    </motion.section>
  )
}

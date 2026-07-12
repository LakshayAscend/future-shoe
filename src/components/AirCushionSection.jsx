import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.8, delay, ease: 'easeOut' },
  }),
};

const techPills = ['Adaptive Air', 'Impact Shield', 'Pressure Map', 'Energy Cell'];

export default function AirCushionSection({ isActive }) {
  return (
    <div
      className="section-overlay flex min-h-screen items-start pt-30 pb-20"
      id="air-cushion"
    >
      <div
        className="w-full max-w-350 mx-auto flex flex-col justify-between min-h-[calc(100vh-200px)] px-4 lg:px-0"
      >
        {/* Top — Section Title */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0}
          className="max-w-120"
        >
          <p className="label-tag mb-5">
            Air Cushion Technology
          </p>

          <h2 className="mb-4 text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] tracking-[-0.02em]">
            Responsive
            <br />
            <span className="text-text-secondary">
              Cushioning
            </span>
          </h2>
        </motion.div>

        {/* Middle — Glass Card with Details */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.2}
          className="glass-card max-w-95 p-6 lg:p-8 relative mt-1 lg:mt-20 self-end lg:self-start lg:ml-20"
        >
          {/* Connector line going right toward the shoe */}
          <motion.div
            initial="hidden"
            animate={isActive ? 'visible' : 'hidden'}
            variants={fadeIn}
            custom={0.6}
            className="connector-line top-1/2 -right-30 w-30"
          />
          <motion.div
            initial="hidden"
            animate={isActive ? 'visible' : 'hidden'}
            variants={fadeIn}
            custom={0.7}
            className="blue-dot absolute top-1/2 -right-31.5 -translate-y-1/2"
          />

          <h3 className="mb-3 font-heading text-lg font-medium">
            Adaptive Air Unit
          </h3>
          <p className="mb-6 text-sm leading-[1.7] text-text-secondary">
            Multi-chamber air cushioning system that dynamically adjusts
            pressure distribution based on ground contact force and stride
            pattern. Each chamber operates independently for personalized
            comfort.
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 border-t border-(--color-border) pt-5">
            <div>
              <span className="font-heading text-[28px] font-semibold text-accent">
                4
              </span>
              <p className="mt-0.5 text-[11px] uppercase tracking-widest text-text-secondary">
                Air Chambers
              </p>
            </div>
            <div>
              <span className="font-heading text-[28px] font-semibold text-accent">
                18mm
              </span>
              <p className="mt-0.5 text-[11px] uppercase tracking-widest text-text-secondary">
                Stack Height
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom — Tech Pills */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.5}
          className="flex flex-wrap gap-3 mt-16 justify-center"
        >
          {techPills.map((pill, i) => (
            <motion.span
              key={pill}
              initial="hidden"
              animate={isActive ? 'visible' : 'hidden'}
              variants={fadeUp}
              custom={0.6 + i * 0.1}
              className="tech-pill"
            >
              {pill}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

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

export default function RubberOutsoleSection({ isActive }) {
  return (
    <div
      className="section-overlay flex min-h-screen items-start pt-30 pb-20"
      id="rubber-outsole"
    >
      <div
        className="w-full max-w-350 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 min-h-[calc(100vh-200px)] px-4 lg:px-0 relative"
      >
        {/* Top Left — Section Title */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0}
          className="max-w-105"
        >
          <p className="label-tag mb-5">Rubber Outsole</p>
          <h2 className="mb-4 text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] tracking-[-0.02em]">
            Precision
            <br />
            <span className="text-text-secondary">Traction
            </span>
          </h2>
          <p className="max-w-95 text-sm leading-[1.7] text-text-secondary">
            Carbon-infused rubber compound engineered for maximum grip across
            every surface condition.
          </p>
        </motion.div>

        {/* Top Right — Secondary Text Block */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.15}
          className="lg:justify-self-end max-w-85 pt-4 lg:pt-5 hidden lg:block"
        >
          <div className="glass-card px-8 py-7">
            <h3 className="font-heading mb-3 text-base font-medium text-text-primary">
              Traction Pattern
            </h3>
            <p className="text-[13px] leading-[1.7] text-text-secondary">
              Hexagonal multi-directional grip pattern with adaptive flex zones
              that optimize contact surface area by up to 40%.
            </p>
          </div>
        </motion.div>

        {/* Bottom Left — Large Glass Detail Card */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.3}
          className="glass-card p-6 lg:p-8 max-w-95 self-end lg:self-center relative mt-40 lg:mt-0"
        >
          {/* Connector line */}
          <motion.div
            initial="hidden"
            animate={isActive ? 'visible' : 'hidden'}
            variants={fadeIn}
            custom={0.7}
            className="connector-line top-[40%] right-[-25] w-[25]"
          />
          <motion.div
            initial="hidden"
            animate={isActive ? 'visible' : 'hidden'}
            variants={fadeIn}
            custom={0.8}
            className="blue-dot absolute top-[40%] -right-26.5 -translate-y-1/2"
          />

          <h3 className="font-heading mb-3 text-lg font-medium">
            Carbon Rubber Compound
          </h3>
          <p className="mb-6 text-sm leading-[1.7] text-text-secondary">
            Our proprietary carbon-infused rubber delivers exceptional
            durability and grip. The compound maintains flexibility across a
            temperature range of -20°C to 50°C, ensuring consistent performance
            in any condition.
          </p>

          <div className="grid grid-cols-3 gap-4 border-t border-border pt-5">
            <div>
              <span className="font-heading text-[22px] font-semibold text-accent">
                9.8
              </span>
              <p className="mt-0.5 text-[10px] uppercase tracking-widest text-text-secondary">
                Grip Score
              </p>
            </div>
            <div>
              <span className="font-heading text-[22px] font-semibold text-accent">
                2x
              </span>
              <p className="mt-0.5 text-[10px] uppercase tracking-widest text-text-secondary">
                Durability
              </p>
            </div>

            <div>
              <span className="font-heading text-[22px] font-semibold text-accent">
                40%
              </span>
              <p className="mt-0.5 text-[10px] uppercase tracking-widest text-text-secondary">
                More Contact
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

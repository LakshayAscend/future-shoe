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

const engineeringLabels = [
  { name: 'Upper Mesh', detail: 'Breathable knit' },
  { name: 'Support Cage', detail: 'Dynamic lockdown' },
  { name: 'Air Chamber', detail: 'Pressurized cushion' },
  { name: 'Midsole Core', detail: 'Ultra foam compound' },
  { name: 'Outsole Plate', detail: 'Carbon rubber' },
];

export default function ExplodedViewSection({ isActive }) {
  return (
    <div className="section-overlay flex min-h-screen items-start pt-30 pb-20" id="exploded-view">
      <div className="w-full max-w-350 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 min-h-[calc(100vh-200px)] px-4 lg:px-0 relative">
        {/* Top Left — Main Heading */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0}
          className="max-w-110"
        >
          <p className="label-tag mb-5">
            Exploded Architecture
          </p>
          <h2 className="mb-4 text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] tracking-[-0.02em]">
            Every Layer
            <br />
            <span className="text-text-secondary">
              Engineered
            </span>
          </h2>
          <p className="max-w-95 text-sm leading-[1.7] text-text-secondary">
            Five precision-engineered layers work in harmony to deliver
            unmatched performance, comfort, and durability.
          </p>
        </motion.div>

        {/* Top Right — Text Block */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.15}
          className="lg:justify-self-end max-w-85 pt-4 lg:pt-5 hidden lg:block"
        >
          <div className="glass-card px-8 py-7">
            <h3 className="font-heading mb-3 text-base font-medium text-text-primary">
              Component System
            </h3>
            <p className="text-[13px] leading-[1.7] text-text-secondary">
              Each component is precision-machined and hand-assembled. The
              modular architecture allows for individual layer replacement
              and performance customization.
            </p>
          </div>
        </motion.div>

        {/* Bottom Left — Engineering Labels Card */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.3}
          className="glass-card p-6 lg:p-8 max-w-[320px] self-end mb-10 relative mt-32 lg:mt-0"
        >
          {/* Connector lines */}
          <motion.div
            initial="hidden"
            animate={isActive ? 'visible' : 'hidden'}
            variants={fadeIn}
            custom={0.7}
            className="connector-line top-[30%] -right-20 w-20"
          />
          <motion.div
            initial="hidden"
            animate={isActive ? 'visible' : 'hidden'}
            variants={fadeIn}
            custom={0.8}
            className="blue-dot absolute top-[30%] -right-22 -translate-y-1/2"
          />

          <p className="label-tag mb-4 text-[10px]">
            Layer Breakdown
          </p>

          {engineeringLabels.map((label, i) => (
            <motion.div
              key={label.name}
              initial="hidden"
              animate={isActive ? 'visible' : 'hidden'}
              variants={fadeUp}
              custom={0.4 + i * 0.08}
              className={`flex items-center justify-between py-2.5 ${i < engineeringLabels.length - 1
                ? 'border-b border-border'
                : ''
                }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="blue-dot h-1 w-1" />
                <span className="text-[13px] font-medium text-text-primary">
                  {label.name}
                </span>
              </div>
              <span className="text-[11px] uppercase tracking-[0.08em] text-text-secondary">
                {label.detail}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function HeroSection({ isActive }) {
  return (
    <div
      className="section-overlay flex min-h-screen flex-col justify-center pt-25"
      id="hero"
    >
      <div
        className="w-full max-w-350 mx-auto grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto] gap-6 min-h-[calc(100vh-160px)] items-start relative px-4 lg:px-0"
      >
        {/* Top Left — Headline + Paragraph */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.1}
          className="pt-16 max-w-130 lg:col-start-1 lg:row-start-1"
        >
          <p className="label-tag mb-4">
            Next Generation Footwear
          </p>
          <h1 className="mb-4 text-[clamp(40px,5vw,72px)] font-bold leading-[1.05] tracking-[-0.03em]">
            Engineered
            <br />
            for the{' '}
            <span className="text-accent">Future</span>
          </h1>
          <p className="mb-8 max-w-105 text-base leading-[1.7] text-zinc-400">
            A revolutionary fusion of adaptive cushioning, precision engineering,
            and breathable performance — crafted for those who move forward.
          </p>
          <div className="flex items-center gap-4">
            <a href="#cta" className="btn-primary">
              Explore Now
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1 7h12m0 0L8 2m5 5L8 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#air-cushion" className="btn-secondary">
              Learn More
            </a>
          </div>
        </motion.div>

        {/* Center space left empty for the canvas shoe */}

        {/* Bottom Left — Glass Insight Card */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.4}
          className="glass-card p-6 lg:p-10 w-full max-w-95 lg:col-start-1 lg:row-start-3 self-end mb-10 lg:mb-16 mt-60 lg:mt-0"
        >
          <div className="flex flex-col gap-6">

            <p className="label-tag mb-4">
              Performance
            </p>
            <p className="mb-4 text-sm leading-[1.7] text-text-secondary">
              92% energy return with adaptive air cushioning that responds to your
              stride in real-time. Built for maximum comfort, zero compromise.
            </p>
            <div className="flex gap-6 border-t border-border pt-4">
              <div>
                <span className="font-heading text-2xl font-semibold text-accent">
                  280g
                </span>
                <p className="mt-0.5 text-[11px] text-text-secondary">
                  Lightweight
                </p>
              </div>

              <div>
                <span className="font-heading text-2xl font-semibold text-accent">
                  92%
                </span>
                <p className="mt-0.5 text-[11px] text-text-secondary">
                  Energy Return
                </p>
              </div>

              <div>
                <span className="font-heading text-2xl font-semibold text-accent">
                  9.8
                </span>
                <p className="mt-0.5 text-[11px] text-text-secondary">
                  Grip Rating
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Right — Secondary CTA */}
        <motion.div
          initial="hidden"
          animate={isActive ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0.5}
          className="lg:col-start-2 lg:row-start-3 self-end justify-self-end mb-10 lg:mb-16 hidden lg:block"
        >
          <a href="#specs" className="btn-secondary font-sm">
            View Specs
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <path
                d="M7 1v12m0 0l5-5m-5 5L2 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-text-secondary">
          Scroll
        </span>

        <div className="scroll-indicator-line" />
      </motion.div>
    </div>
  );
}

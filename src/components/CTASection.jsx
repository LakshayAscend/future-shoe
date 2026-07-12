import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const techLabels = ['React', 'Vite', 'Framer Motion', 'Canvas', 'TailwindCSS'];

export default function CTASection() {
  return (
    <section
      id="cta"
      className="min-h-screen bg-transparent flex items-center justify-center py-20 px-6 lg:py-32 lg:px-16 relative z-20"
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(89,216,255,0.03)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-175 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={0}
        >
          <p className="label-tag mb-8 justify-center">
            Let's Connect
          </p>
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={0.1}
          className="mb-6 text-[clamp(36px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.03em]"
        >
          Ready to Build
          <br />
          <span className="text-text-secondary">
            Experiences Like This?
          </span>
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={0.2}
          className="mx-auto mb-12 max-w-125 text-base leading-[1.7] text-text-secondary"
        >
          Premium interactive experiences that push the boundaries of what's
          possible on the web. From concept to production.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={0.3}
        >
          <a href="#" className="btn-glass">
            Start a Project
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
              <path
                d="M1 7h12m0 0L8 2m5 5L8 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </motion.div>

        {/* Tech Labels */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={0.5}
          className="mt-16 flex flex-wrap justify-center gap-6"
        >
          {techLabels.map((label) => (
            <span
              key={label}
              className="text-xs font-normal tracking-[0.08em] text-text-secondary opacity-40"
            >
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

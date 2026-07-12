import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const specs = [
  { label: 'Upper', value: 'Premium Mesh' },
  { label: 'Midsole', value: 'Ultra Foam' },
  { label: 'Air Unit', value: 'Adaptive Cushion' },
  { label: 'Support Plate', value: 'Composite Polymer' },
  { label: 'Outsole', value: 'Carbon Rubber' },
  { label: 'Weight', value: '280g' },
  { label: 'Energy Return', value: '92%' },
  { label: 'Grip Rating', value: '9.8 / 10' },
];

export default function SpecificationsSection() {
  return (
    <section
      id="specs"
      className="min-h-screen bg-transparent flex items-center justify-center py-20 px-6 lg:py-32 lg:px-16 relative z-20"
    >
      <div className="w-full max-w-200">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          custom={0}
          className="text-center mb-20"
        >
          <p className="label-tag flex items-center justify-center mb-6">
            Technical Details
          </p>
          <h2 className="mb-5 text-[clamp(36px,5vw,64px)] font-semibold leading-[1.1] tracking-[-0.03em]">
            Specifications
          </h2>
          <p className="mx-auto max-w-120 text-base leading-[1.7] text-text-secondary">
            Every detail engineered for peak performance. Nothing wasted,
            nothing compromised.
          </p>
        </motion.div>

        {/* Spec Rows */}
        <div>
          {specs.map((spec, i) => (
            <motion.div
              key={spec.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeUp}
              custom={i * 0.08}
              className="spec-row"
            >
              <div className="spec-label">
                <div className="spec-dot" />
                {spec.label}
              </div>
              <div className="spec-value">{spec.value}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

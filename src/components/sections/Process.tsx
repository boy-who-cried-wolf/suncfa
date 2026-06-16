import { motion } from "framer-motion";
import { processSteps } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateIn } from "../ui/AnimateIn";

export function Process() {
  return (
    <section id="process" className="section-padding overflow-hidden bg-white">
      <div className="container-wide">
        <AnimateIn>
          <SectionHeading
            eyebrow="How It Works"
            title="The Process"
            description="If you're not financially minded, or don't have any disposable income to spare, we appreciate that setting financial goals can be difficult. That's where we can help."
          />
        </AnimateIn>

        <div className="relative">
          <motion.div
            className="absolute left-8 top-0 hidden h-full w-px md:block lg:left-1/2"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              originY: 0,
              background:
                "linear-gradient(to bottom, #0ea5e9, #c9a227, #0ea5e9)",
            }}
          />

          <div className="space-y-8">
            {processSteps.map((step, i) => (
              <AnimateIn
                key={step.step}
                variant={i % 2 === 0 ? "slideLeft" : "slideRight"}
                delay={i * 0.08}
                className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                  i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className="hidden lg:block lg:w-1/2" />

                <motion.div
                  className="absolute left-8 z-10 hidden h-5 w-5 -translate-x-1/2 rounded-full border-4 border-white bg-ocean-500 shadow-lg shadow-ocean-500/40 md:block lg:left-1/2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.2 + i * 0.1,
                    type: "spring",
                    stiffness: 400,
                  }}
                />

                <div
                  className={`md:pl-16 lg:w-1/2 lg:pl-0 ${
                    i % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:pl-12"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="rounded-2xl border border-sand-100 bg-sand-50 p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-navy-900/5 md:p-8"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-bold text-white">
                      {step.step}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-navy-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-700/80">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>

        <AnimateIn delay={0.2} className="mx-auto mt-12 max-w-3xl text-center">
          <p className="leading-relaxed text-navy-700/80">
            Our Financial Advisers can work with you to assess your current financial
            situation, your debts, your superannuation, your income, and create a
            plan to set you on your way to build, safeguard and achieve your
            financial goals.
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}

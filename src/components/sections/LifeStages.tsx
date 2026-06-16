import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { lifeStages } from "../../data/content";
import { Button } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateIn, Stagger, StaggerItem } from "../ui/AnimateIn";
import { cn } from "../../lib/cn";

export function LifeStages() {
  const [active, setActive] = useState(0);
  const stage = lifeStages[active];

  return (
    <section id="life-stages" className="section-padding overflow-hidden bg-white">
      <div className="container-wide">
        <AnimateIn>
          <SectionHeading
            eyebrow="Your Journey"
            title="Life Stages"
            description="Financial advice tailored to where you are in life — from starting out to enjoying retirement."
          />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <Stagger className="mb-8 flex flex-wrap justify-center gap-2">
            {lifeStages.map((s, i) => (
              <StaggerItem key={s.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                    active === i
                      ? "bg-navy-900 text-white shadow-lg shadow-navy-900/25 scale-105"
                      : "bg-sand-100 text-navy-700 hover:bg-sand-100/80 hover:scale-105",
                  )}
                >
                  {s.label}
                </button>
              </StaggerItem>
            ))}
          </Stagger>
        </AnimateIn>

        <AnimateIn variant="scaleIn" delay={0.15}>
          <div className="overflow-hidden rounded-3xl border border-sand-100 bg-sand-50 shadow-xl shadow-navy-900/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid lg:grid-cols-2"
              >
                <div className="relative min-h-[280px] overflow-hidden lg:min-h-[480px]">
                  <motion.img
                    src={stage.image}
                    alt={stage.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy-950/20" />
                </div>

                <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
                  <h3 className="font-display text-2xl font-bold text-navy-900 md:text-3xl">
                    {stage.title}
                  </h3>

                  <div className="mt-4 space-y-3 leading-relaxed text-navy-700/90">
                    {stage.intro.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                  </div>

                  <div className="mt-8 space-y-6">
                    {stage.sections.map((section, si) => (
                      <motion.div
                        key={section.title}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + si * 0.08 }}
                      >
                        <h4 className="font-display font-semibold text-navy-900">
                          {section.title}
                        </h4>
                        <ul className="mt-2 space-y-1.5">
                          {section.items.map((item) => (
                            <li
                              key={item.slice(0, 50)}
                              className="flex items-start gap-2 text-sm text-navy-700/80"
                            >
                              <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-ocean-500" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Button href="#contact" variant="secondary">
                      Book a Consultation
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

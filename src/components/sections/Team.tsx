import { motion } from "framer-motion";
import { team } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateIn, Stagger, StaggerItem } from "../ui/AnimateIn";

export function Team() {
  return (
    <section id="team" className="section-padding overflow-hidden bg-sand-50">
      <div className="container-wide">
        <AnimateIn>
          <SectionHeading
            eyebrow="Our People"
            title="Meet The Team"
            description="At Sunshine Coast Financial Advisers, our adviser Nathan is fully qualified with a Graduate Diploma in Financial Planning. Nathan has worked for many years at one of Australia's biggest financial institutions, gaining invaluable industry knowledge before our business was born in 2018."
          />
        </AnimateIn>

        <Stagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <StaggerItem key={member.name}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg shadow-navy-900/5"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <motion.img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-6"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="font-display text-xl font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="text-sm text-ocean-400">{member.role}</p>
                    {member.credentials && (
                      <p className="mt-1 text-xs text-white/60">
                        {member.credentials}
                      </p>
                    )}
                  </motion.div>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-navy-700/80">
                    {member.bio}
                  </p>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

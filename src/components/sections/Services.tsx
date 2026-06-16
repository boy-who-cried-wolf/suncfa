import {
  CreditCard,
  FileText,
  LineChart,
  PiggyBank,
  Shield,
  Sun,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { motion } from "framer-motion";
import { services } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateIn, Stagger, StaggerItem } from "../ui/AnimateIn";

const iconMap = {
  "piggy-bank": PiggyBank,
  "trending-up": TrendingUp,
  wallet: Wallet,
  "line-chart": LineChart,
  "credit-card": CreditCard,
  shield: Shield,
  "file-text": FileText,
  sun: Sun,
  users: Users,
};

export function Services() {
  return (
    <section id="services" className="section-padding overflow-hidden bg-navy-950">
      <div className="container-wide">
        <AnimateIn>
          <SectionHeading
            light
            eyebrow="What We Offer"
            title="Our Financial Services"
            description="Comprehensive financial advice across superannuation, investments, insurance, estate planning and more."
          />
        </AnimateIn>

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <StaggerItem key={service.title}>
                <motion.article
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <motion.div
                    className="mb-4 inline-flex rounded-xl bg-ocean-500/20 p-3 text-ocean-400"
                    whileHover={{ rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {service.description}
                  </p>
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

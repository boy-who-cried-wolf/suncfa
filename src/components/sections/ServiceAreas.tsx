import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { serviceAreas } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateIn, Stagger, StaggerItem } from "../ui/AnimateIn";

export function ServiceAreas() {
  return (
    <section className="section-padding overflow-hidden bg-gradient-to-br from-navy-900 to-navy-950">
      <div className="container-wide text-center">
        <AnimateIn>
          <SectionHeading
            light
            eyebrow="Locations"
            title="Service Areas"
            description="Servicing the Sunshine Coast and surrounding regions with mobile financial advisers also available in Brisbane."
          />
        </AnimateIn>

        <Stagger className="flex flex-wrap justify-center gap-3">
          {serviceAreas.map((area) => (
            <StaggerItem key={area}>
              <motion.span
                whileHover={{ scale: 1.06, y: -2 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm"
              >
                <MapPin className="h-4 w-4 text-ocean-400" />
                {area}
              </motion.span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

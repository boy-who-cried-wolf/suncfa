import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "../../data/content";
import { AnimateIn, Stagger, StaggerItem } from "../ui/AnimateIn";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-navy-950 text-white/70">
      <div className="container-wide px-5 py-16 md:px-8">
        <Stagger className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <StaggerItem className="lg:col-span-2">
            <motion.img
              src="/images/logo.jpg"
              alt={site.name}
              className="h-12 w-auto"
              whileHover={{ scale: 1.04 }}
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {site.tagline}. Local financial advisers on the Sunshine Coast,
              licensed under Infocus Securities Pty Ltd.
            </p>
            <motion.a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white/60 hover:text-ocean-400"
            >
              Follow us on Facebook
            </motion.a>
          </StaggerItem>

          <StaggerItem>
            <h4 className="font-display font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:text-ocean-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h4 className="font-display font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 hover:text-ocean-400"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 hover:text-ocean-400"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-ocean-400"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  {site.address}
                </a>
              </li>
            </ul>
          </StaggerItem>
        </Stagger>

        <AnimateIn delay={0.2}>
          <div className="mt-12 border-t border-white/10 pt-8">
            <div className="flex flex-col gap-4 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
              <p>
                &copy; {year} {site.name}. All rights reserved.
              </p>
              <p>
                ABN: {site.abn} &middot; {site.license}
              </p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </footer>
  );
}

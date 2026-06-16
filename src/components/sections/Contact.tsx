import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { contactServices, site } from "../../data/content";
import { Button } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateIn, Stagger, StaggerItem } from "../ui/AnimateIn";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding overflow-hidden bg-sand-50">
      <div className="container-wide">
        <AnimateIn>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Contact Our Team"
            description="The experienced financial advisers at Sunshine Coast Financial Advisers can assist you across a wide range of financial matters. Contact us today for a complimentary, initial consultation!"
          />
        </AnimateIn>

        <div className="grid gap-12 lg:grid-cols-5">
          <Stagger className="space-y-6 lg:col-span-2">
            <StaggerItem>
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-white p-6 shadow-lg shadow-navy-900/5"
              >
                <h3 className="font-display font-semibold text-navy-900">
                  Contact Details
                </h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <a
                      href={`tel:${site.phone.replace(/\s/g, "")}`}
                      className="flex items-start gap-3 text-navy-700/80 hover:text-ocean-500"
                    >
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-ocean-500" />
                      <span>{site.phone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${site.mobile.replace(/\s/g, "")}`}
                      className="flex items-start gap-3 text-navy-700/80 hover:text-ocean-500"
                    >
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-ocean-500" />
                      <span>{site.mobile}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-start gap-3 text-navy-700/80 hover:text-ocean-500"
                    >
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-ocean-500" />
                      <span>{site.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 text-navy-700/80 hover:text-ocean-500"
                    >
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ocean-500" />
                      <span>{site.address}</span>
                    </a>
                  </li>
                </ul>
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-navy-900 p-6 text-white"
              >
                <h3 className="font-display font-semibold">Trading Hours</h3>
                <p className="mt-2 text-white/70">{site.hours}</p>
                <p className="mt-4 text-sm text-white/50">
                  Saturday & Sunday: Closed
                </p>
              </motion.div>
            </StaggerItem>
          </Stagger>

          <AnimateIn variant="slideRight" delay={0.15} className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl bg-white p-8 text-center shadow-lg shadow-navy-900/5"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-ocean-500/20 text-ocean-500"
                  >
                    <Mail className="h-8 w-8" />
                  </motion.div>
                  <h3 className="font-display text-xl font-bold text-navy-900">
                    Thank you for contacting us
                  </h3>
                  <p className="mt-2 max-w-md text-navy-700/80">
                    We will get back to you as soon as possible.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rounded-2xl bg-white p-8 shadow-lg shadow-navy-900/5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="w-full rounded-xl border border-sand-100 bg-sand-50 px-4 py-3 text-navy-900 outline-none transition focus:border-ocean-500 focus:ring-2 focus:ring-ocean-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        className="w-full rounded-xl border border-sand-100 bg-sand-50 px-4 py-3 text-navy-900 outline-none transition focus:border-ocean-500 focus:ring-2 focus:ring-ocean-500/20"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="w-full rounded-xl border border-sand-100 bg-sand-50 px-4 py-3 text-navy-900 outline-none transition focus:border-ocean-500 focus:ring-2 focus:ring-ocean-500/20"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Service
                      </label>
                      <select
                        id="service"
                        name="service"
                        className="w-full rounded-xl border border-sand-100 bg-sand-50 px-4 py-3 text-navy-900 outline-none transition focus:border-ocean-500 focus:ring-2 focus:ring-ocean-500/20"
                      >
                        <option value="">Select a service...</option>
                        {contactServices.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="w-full resize-none rounded-xl border border-sand-100 bg-sand-50 px-4 py-3 text-navy-900 outline-none transition focus:border-ocean-500 focus:ring-2 focus:ring-ocean-500/20"
                      />
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button type="submit" variant="secondary" className="w-full sm:w-auto">
                      Send Message
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

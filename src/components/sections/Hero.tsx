import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { features, heroSlides, site } from "../../data/content";
import { Button } from "../ui/Button";
import { Stagger, StaggerItem } from "../ui/AnimateIn";
import { cn } from "../../lib/cn";

const SLIDE_DURATION = 7000;

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setCurrent((i) => (i + 1) % heroSlides.length),
    [],
  );
  const prev = useCallback(
    () => setCurrent((i) => (i - 1 + heroSlides.length) % heroSlides.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [paused, next]);

  const slide = heroSlides[current];

  return (
    <section
      className="relative min-h-screen overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={slide.image}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <motion.img
            src={slide.image}
            alt={slide.alt}
            className="h-full w-full object-cover"
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(14,165,233,0.18)_0%,transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(201,162,39,0.12)_0%,transparent_45%)]" />

      <div className="container-wide relative flex min-h-screen flex-col justify-center px-5 pb-20 pt-32 md:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/90 backdrop-blur-md"
            >
              <motion.span
                className="h-2 w-2 rounded-full bg-gold-500"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              {site.since}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl lg:text-7xl"
            >
              Financial Advisor
              <span className="block bg-gradient-to-r from-ocean-400 to-ocean-500 bg-clip-text text-transparent">
                Sunshine Coast
              </span>
            </motion.h1>

            <AnimatePresence mode="wait">
              <motion.p
                key={slide.caption}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
                className="mt-4 text-lg font-medium text-gold-400 md:text-xl"
              >
                {slide.caption}
              </motion.p>
            </AnimatePresence>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-4 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl"
            >
              {site.tagline}. Your local, qualified and experienced financial
              advisers — building long-term relationships to help you grow,
              protect and enjoy your wealth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button href="#contact" variant="primary">
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#about" variant="outline">
                Learn More
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-6 text-sm text-white/45"
            >
              {site.license}
            </motion.p>
          </div>

          <Stagger className="lg:col-span-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <StaggerItem key={feature}>
                  <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-colors hover:bg-white/10">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
                    <span className="text-sm font-medium text-white/90">
                      {feature}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </Stagger>
        </div>

        <div className="absolute bottom-8 left-5 right-5 flex items-center justify-between md:left-8 md:right-8">
          <div className="flex items-center gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="group relative h-2 overflow-hidden rounded-full bg-white/20 transition-all"
                style={{ width: i === current ? 40 : 12 }}
              >
                {i === current && (
                  <motion.span
                    layoutId="hero-progress"
                    className="absolute inset-0 rounded-full bg-gold-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
                    style={{ transformOrigin: "left" }}
                  />
                )}
                <span
                  className={cn(
                    "absolute inset-0 rounded-full transition-colors group-hover:bg-white/40",
                    i === current ? "bg-gold-500" : "",
                  )}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

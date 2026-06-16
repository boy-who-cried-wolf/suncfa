import { Button } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateIn } from "../ui/AnimateIn";

export function About() {
  return (
    <section id="about" className="section-padding overflow-hidden bg-sand-50">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimateIn variant="slideLeft" className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-ocean-500/20 to-gold-500/20 blur-2xl" />
            <img
              src="/images/about-piggybank.jpg"
              alt="Financial planning on the Sunshine Coast"
              className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl shadow-navy-900/10"
            />
          </AnimateIn>

          <AnimateIn variant="slideRight" delay={0.15}>
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="Sunshine Coast Based With Mobile Financial Advisers in Brisbane"
            />
            <div className="space-y-4 leading-relaxed text-navy-700/90">
              <p>
                Welcome to Sunshine Coast Financial Advisers, offering financial
                advice for everyone. We are your local, qualified and experienced
                financial advisers on the Sunshine Coast, servicing Caloundra,
                Caboolture, Noosa, Maroochydore and Mooloolaba.
              </p>
              <p>
                At Sunshine Coast Financial Advisers, we place a strong focus on
                building long-term relationships with our clients. We work closely
                with all clients during life's journey, providing tailored
                strategies that aim to maximise wealth and empower clients to set
                and work towards their financial goals, now and into the future.
              </p>
              <p>
                How our team can assist you will depend on what life stage you are
                currently at, what you require and what you value – as this varies
                for everybody. Take the opportunity to book an appointment with one
                of our advisers to gain a better understanding of where you are at
                and how we can help.
              </p>
            </div>
            <div className="mt-8">
              <Button href="#contact" variant="secondary">
                Book a Consultation
              </Button>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

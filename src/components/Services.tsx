import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/content';
import { Reveal } from '@/components/Reveal';

export function Services() {
  return (
    <section id="services" className="bg-white py-24 lg:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4 justify-center">
            <span className="h-px w-8 bg-brand-500" />
            What I Offer
            <span className="h-px w-8 bg-brand-500" />
          </span>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-ink-950 sm:text-4xl lg:text-[2.75rem]">
            Comprehensive real estate services
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Whether you're buying your first home, selling a long-time residence, or
            growing an investment portfolio — there's a plan for every stage.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                  className="group flex h-full flex-col rounded-xl2 border border-ink-100 bg-white p-7 shadow-soft transition-shadow duration-300 hover:shadow-card"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-ink-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-ink-100 pt-5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm text-ink-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <a href="#contact" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-900">
            Not sure which fits? Let's talk it through
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

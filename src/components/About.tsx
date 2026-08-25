import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { REALTOR, STATS } from '@/data/content';
import { Reveal } from '@/components/Reveal';

export function About() {
  return (
    <section id="about" className="relative bg-white py-24 lg:py-32">
      <div className="container-px grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Portrait */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-xl2 border border-ink-100" />
            <div className="absolute -bottom-4 -right-4 h-full w-full rounded-xl2 bg-brand-100/60" />
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="relative overflow-hidden rounded-xl2 shadow-card"
            >
              <img
                src={REALTOR.portrait}
                alt={`${REALTOR.name}, ${REALTOR.title}`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/70 to-transparent p-6">
                <p className="font-serif text-2xl font-semibold text-white">{REALTOR.name}</p>
                <p className="text-sm text-white/80">{REALTOR.title}</p>
              </div>
            </motion.div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow mb-5">
              <span className="h-px w-8 bg-brand-500" />
              About
            </span>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-ink-950 sm:text-4xl lg:text-[2.75rem]">
              A trusted guide for one of life's biggest decisions
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-ink-600">{REALTOR.intro}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                'Personal, one-on-one representation',
                'Data-driven pricing & negotiation',
                'End-to-end transaction support',
                'Trusted by 480+ families & investors',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 grid grid-cols-3 gap-4 rounded-xl2 border border-ink-100 bg-ink-50/60 p-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-3xl font-semibold text-ink-950 sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-xs text-ink-400">
              Sample / demo statistics for illustration purposes.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

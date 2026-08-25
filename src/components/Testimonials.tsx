import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/content';
import { Reveal } from '@/components/Reveal';

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-ink-50 py-24 lg:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4 justify-center">
            <span className="h-px w-8 bg-brand-500" />
            Client Stories
            <span className="h-px w-8 bg-brand-500" />
          </span>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-ink-950 sm:text-4xl lg:text-[2.75rem]">
            Trusted by buyers, sellers, and investors
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Sample testimonials representing the kind of relationships I build with every client.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} as="article" delay={i * 0.1}>
              <motion.figure
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                className="flex h-full flex-col rounded-xl2 border border-ink-100 bg-white p-8 shadow-soft transition-shadow duration-300 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-ink-200" />
                </div>

                <blockquote className="mt-5 flex-1 text-base leading-relaxed text-ink-700">
                  "{t.quote}"
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    loading="lazy"
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-ink-950">{t.name}</p>
                    <p className="text-sm text-ink-500">{t.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 text-center">
          <p className="text-xs text-ink-400">
            Sample / demo testimonials with placeholder names for illustration purposes.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

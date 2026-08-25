import { motion } from 'framer-motion';
import { WHY_WORK } from '@/data/content';
import { Reveal } from '@/components/Reveal';

export function WhyWorkWithMe() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 text-white lg:py-32">
      {/* subtle texture */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-brand-700/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-gold-700/20 blur-3xl" />
      </div>

      <div className="container-px relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4 justify-center text-brand-300">
            <span className="h-px w-8 bg-brand-400" />
            Why Work With Me
            <span className="h-px w-8 bg-brand-400" />
          </span>
          <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]">
            The difference is in the details
          </h2>
          <p className="mt-4 text-lg text-ink-300">
            Four principles that shape every client relationship and every transaction.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_WORK.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                  className="group h-full rounded-xl2 border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors duration-300 hover:bg-white/[0.08]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/20 text-brand-300 transition-colors duration-300 group-hover:bg-brand-400 group-hover:text-ink-950">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-300">
                    {item.description}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

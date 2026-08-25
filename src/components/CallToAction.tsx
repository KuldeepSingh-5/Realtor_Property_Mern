import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export function CallToAction() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-px">
        <Reveal>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl bg-ink-950 px-6 py-16 text-center text-white sm:px-12 lg:py-24"
          >
            <div className="pointer-events-none absolute inset-0 opacity-70">
              <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl" />
              <div className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-gold-600/20 blur-3xl" />
            </div>
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Ready to Make Your Next Move?
              </h2>
              <p className="mt-5 text-lg text-ink-300">
                Book a free, no-obligation consultation and let's map out your next
                chapter — whether that's buying, selling, or investing.
              </p>
              <button
                onClick={() => scrollTo('#contact')}
                className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gold-400 px-8 py-4 text-base font-semibold text-ink-950 shadow-lift transition-all duration-300 hover:bg-gold-300"
              >
                Book a Free Consultation
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

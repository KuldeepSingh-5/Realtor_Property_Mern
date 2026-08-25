import { motion } from 'framer-motion';
import { Bed, Bath, Maximize, MapPin, ArrowUpRight } from 'lucide-react';
import { PROPERTIES, type Property } from '@/data/content';
import { Reveal } from '@/components/Reveal';

function PropertyCard({ property, index }: { property: Property; index: number }) {
  return (
    <Reveal as="article" delay={index * 0.08}>
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-ink-100 bg-white shadow-soft transition-shadow duration-300 hover:shadow-card"
      >
        <div className="relative overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            loading="lazy"
            className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          {property.tag && (
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-900 backdrop-blur">
              {property.tag}
            </span>
          )}
          <span className="absolute right-4 top-4 rounded-full bg-ink-950/85 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
            {property.price}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-serif text-xl font-semibold text-ink-950">{property.title}</h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink-500">
            <MapPin className="h-4 w-4 text-brand-600" />
            {property.location}
          </p>

          <div className="mt-5 flex items-center gap-5 border-t border-ink-100 pt-4 text-sm text-ink-700">
            <span className="flex items-center gap-1.5">
              <Bed className="h-4 w-4 text-ink-400" />
              {property.beds} Beds
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-ink-400" />
              {property.baths} Baths
            </span>
            <span className="flex items-center gap-1.5">
              <Maximize className="h-4 w-4 text-ink-400" />
              {property.sqft.toLocaleString()} ft²
            </span>
          </div>

          <button className="group/btn mt-6 inline-flex items-center justify-between gap-2 rounded-full border border-ink-200 px-4 py-2.5 text-sm font-semibold text-ink-800 transition-all duration-300 hover:border-ink-900 hover:bg-ink-900 hover:text-white">
            View Details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function Properties() {
  return (
    <section id="properties" className="bg-ink-50 py-24 lg:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4 justify-center">
            <span className="h-px w-8 bg-brand-500" />
            Featured Listings
            <span className="h-px w-8 bg-brand-500" />
          </span>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-ink-950 sm:text-4xl lg:text-[2.75rem]">
            Handpicked homes for discerning buyers
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            A curated selection of sample properties — each one representative of the
            quality and character I help my clients find.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROPERTIES.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <p className="text-xs text-ink-400">
            Sample property listings for demonstration purposes only.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

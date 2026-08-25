import { Building2 } from 'lucide-react';
import { NAV_LINKS, SOCIAL_LINKS, REALTOR } from '@/data/content';

export function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-ink-100 bg-white">
      <div className="container-px py-16">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 text-white">
                <Building2 className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="font-serif text-lg font-semibold tracking-wide text-ink-900">
                REAL ESTATE
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-500">
              {REALTOR.name} — {REALTOR.title}. Personalized real estate guidance for
              buyers, sellers, and investors across British Columbia.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-medium text-ink-600 transition-colors duration-300 hover:border-ink-900 hover:bg-ink-900 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-sm text-ink-600 transition-colors hover:text-ink-950"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
              Contact
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink-600">
              <li>
                <a href={`mailto:${REALTOR.email}`} className="transition-colors hover:text-ink-950">
                  {REALTOR.email}
                </a>
              </li>
              <li>{REALTOR.phone}</li>
              <li>Greater Vancouver & BC</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-100 pt-8 sm:flex-row">
          <p className="text-xs text-ink-400">
            © 2026 Real Estate Demo. Built for demonstration purposes.
          </p>
          <p className="text-xs text-ink-400">
            Sample content & imagery for illustration only.
          </p>
        </div>
      </div>
    </footer>
  );
}

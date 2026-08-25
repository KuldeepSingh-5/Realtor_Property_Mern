import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Clock, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO, REALTOR } from '@/data/content';
import { Reveal } from '@/components/Reveal';

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) next.email = 'Please enter your email.';
    else if (!EMAIL_RE.test(form.email)) next.email = 'Please enter a valid email.';
    if (!form.message.trim()) next.message = 'Please enter a message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const inputBase =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/40';
  const inputState = (hasError?: string) =>
    hasError ? 'border-red-300 focus:border-red-400' : 'border-ink-200 focus:border-brand-500';

  const contactItems = [
    { icon: Mail, label: 'Email', value: CONTACT_INFO.email },
    { icon: Phone, label: 'Phone', value: CONTACT_INFO.phone },
    { icon: Clock, label: 'Hours', value: CONTACT_INFO.hours },
    { icon: MapPin, label: 'Region', value: CONTACT_INFO.region },
  ];

  return (
    <section id="contact" className="bg-ink-50 py-24 lg:py-32">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mb-4 justify-center">
            <span className="h-px w-8 bg-brand-500" />
            Get in Touch
            <span className="h-px w-8 bg-brand-500" />
          </span>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-ink-950 sm:text-4xl lg:text-[2.75rem]">
            Let's start a conversation
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Tell me a little about what you're looking for and I'll get back to you
            within one business day.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Contact info */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-xl2 border border-ink-100 bg-white p-8 shadow-soft">
              <div>
                <p className="font-serif text-2xl font-semibold text-ink-950">
                  {REALTOR.name}
                </p>
                <p className="mt-1 text-sm text-ink-500">{REALTOR.title}</p>

                <ul className="mt-8 space-y-5">
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.label} className="flex items-start gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-sm text-ink-800">{item.value}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="mt-8 border-t border-ink-100 pt-6 text-xs text-ink-400">
                Demo contact information — no real-world phone or address. Replace with
                your real details before going live.
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl2 border border-ink-100 bg-white p-8 shadow-soft"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink-800">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Your full name"
                    className={`${inputBase} ${inputState(errors.name)}`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink-800">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`${inputBase} ${inputState(errors.email)}`}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink-800">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="(optional)"
                    className={`${inputBase} ${inputState()}`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink-800">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Tell me about your goals, timeline, or any property you're interested in."
                    className={`${inputBase} ${inputState(errors.message)} resize-none`}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
                </div>
              </div>

              <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className="btn-primary group">
                  Send Message
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>

                <AnimatePresence>
                  {sent && (
                    <motion.p
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm font-medium text-brand-700"
                    >
                      <CheckCircle2 className="h-5 w-5" />
                      Thank you — your message has been received.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

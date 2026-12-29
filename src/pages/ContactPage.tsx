import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { BUDGET_RANGES } from '../data/studioContent.ts';
import type { Category, RoutePath, StudioSettings } from '../types.ts';

interface ContactPageProps {
  settings: StudioSettings;
  categories: Category[];
  onNavigate: (path: RoutePath) => void;
}

export function ContactPage({ settings, categories, onNavigate }: ContactPageProps) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    projectType: categories[0]?.name || 'Residential Architecture',
    estimatedBudget: '$500K – $1M',
    projectLocation: '',
    message: '',
    website: '', // honeypot
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please share a brief overview of your project (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to send enquiry.');
      }
      setSuccess(
        data.message ||
          'Thank you. Your enquiry has been received and our partners will reply shortly.',
      );
      setForm({
        fullName: '',
        email: '',
        phone: '',
        projectType: categories[0]?.name || 'Residential Architecture',
        estimatedBudget: '$500K – $1M',
        projectLocation: '',
        message: '',
        website: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F4F1EA] min-h-screen pt-28 md:pt-36 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#A6A49E]/45">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">Contact</p>
            <h1 className="font-editorial text-5xl md:text-6xl leading-[1.03] text-[#171717]">
              Begin a Conversation
            </h1>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm md:text-[15px] leading-relaxed text-[#171717]/75 max-w-md">
              We accept a limited number of commissions each year to preserve senior partner
              involvement from first sketch to final handover.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pt-16">
          {/* Studio Information */}
          <aside className="lg:col-span-4 space-y-10">
            <div className="space-y-2">
              <p className="text-xs text-[#777C68] tracking-[0.06em]">Direct Enquiries</p>
              <p className="text-base text-[#171717]">
                <a
                  href={`mailto:${settings.email}`}
                  className="underline underline-offset-4 decoration-[#A6A49E] hover:text-[#777C68]"
                >
                  {settings.email}
                </a>
              </p>
              <p className="font-tabular text-sm text-[#171717]/75">{settings.phone}</p>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-[#777C68] tracking-[0.06em]">Headquarters</p>
              <p className="text-sm text-[#171717] leading-relaxed">{settings.address}</p>
              <p className="text-xs text-[#171717]/65">{settings.city}</p>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-[#777C68] tracking-[0.06em]">Studio Hours</p>
              <p className="text-sm text-[#171717]/80">Monday – Friday · 09:00 – 18:30 CET</p>
              <p className="text-xs text-[#171717]/60">Private visits by appointment</p>
            </div>

            <div className="pt-4 border-t border-[#A6A49E]/40 space-y-4">
              <p className="font-editorial text-2xl text-[#171717]">
                Prefer a scheduled conversation?
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/book-consultation')}
                className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#171717] pb-1 hover:text-[#777C68] hover:border-[#777C68] transition-colors cursor-pointer"
              >
                Book a private consultation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>

          {/* Enquiry Form */}
          <div className="lg:col-span-8 bg-white border border-[#A6A49E]/35 p-8 md:p-12">
            {success && (
              <div className="mb-8 p-5 bg-[#F4F1EA] border border-[#777C68]/40 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#777C68] shrink-0 mt-0.5" />
                <div className="text-sm text-[#171717] leading-relaxed">{success}</div>
              </div>
            )}
            {error && (
              <div
                role="alert"
                className="mb-8 p-4 bg-[#FDF2F2] border border-[#B91C1C]/30 text-sm text-[#991B1B]"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-7" noValidate>
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="block space-y-2">
                  <span className="text-xs text-[#171717]/75 tracking-[0.03em]">Full Name *</span>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Clara Lindholm"
                    className="w-full border-b border-[#A6A49E] bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#A6A49E] focus:outline-none focus:border-[#171717]"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-xs text-[#171717]/75 tracking-[0.03em]">
                    Email Address *
                  </span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="clara@domain.com"
                    className="w-full border-b border-[#A6A49E] bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#A6A49E] focus:outline-none focus:border-[#171717]"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-xs text-[#171717]/75 tracking-[0.03em]">Phone Number</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+41 44 000 00 00"
                    className="w-full border-b border-[#A6A49E] bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#A6A49E] focus:outline-none focus:border-[#171717]"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-xs text-[#171717]/75 tracking-[0.03em]">
                    Project Location
                  </span>
                  <input
                    type="text"
                    value={form.projectLocation}
                    onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
                    placeholder="Lake Como, Italy"
                    className="w-full border-b border-[#A6A49E] bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#A6A49E] focus:outline-none focus:border-[#171717]"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-xs text-[#171717]/75 tracking-[0.03em]">
                    Project Type *
                  </span>
                  <select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full border-b border-[#A6A49E] bg-transparent py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                  >
                    {(categories.length > 0
                      ? categories.map((c) => c.name)
                      : [
                          'Residential Architecture',
                          'Commercial Architecture',
                          'Interior Design',
                          'Hospitality',
                          'Landscape Architecture',
                          'Institutional Projects',
                        ]
                    ).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-2">
                  <span className="text-xs text-[#171717]/75 tracking-[0.03em]">
                    Estimated Budget
                  </span>
                  <select
                    value={form.estimatedBudget}
                    onChange={(e) => setForm({ ...form, estimatedBudget: e.target.value })}
                    className="w-full border-b border-[#A6A49E] bg-transparent py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-xs text-[#171717]/75 tracking-[0.03em]">
                  Project Overview *
                </span>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share context on your site, architectural vision, target timeline, and spatial ambitions..."
                  className="w-full border-b border-[#A6A49E] bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#A6A49E] focus:outline-none focus:border-[#171717] resize-y"
                />
              </label>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#171717]/55">
                  All enquiries remain strictly confidential.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#171717] text-[#F4F1EA] px-8 py-3.5 text-xs font-medium tracking-[0.06em] hover:bg-[#777C68] transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

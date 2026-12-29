import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { MEETING_TYPES, TIME_SLOTS } from '../data/studioContent.ts';
import type { Consultation, RoutePath } from '../types.ts';

interface BookConsultationPageProps {
  onNavigate: (path: RoutePath) => void;
}

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toISOString().split('T')[0] || '2027-01-15';
}

export function BookConsultationPage({ onNavigate }: BookConsultationPageProps) {
  const [meetingType, setMeetingType] = useState<'Studio Visit' | 'Video Call' | 'Site Walkthrough'>('Studio Visit');
  const [preferredDate, setPreferredDate] = useState<string>(getTomorrowIso());
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[1]);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<Consultation | null>(null);

  useEffect(() => {
    let active = true;
    setLoadingSlots(true);
    fetch(`/api/consultations/availability?date=${encodeURIComponent(preferredDate)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const taken = Array.isArray(data.bookedSlots) ? data.bookedSlots : [];
        setBookedSlots(taken);
        if (taken.includes(timeSlot)) {
          const nextFree = TIME_SLOTS.find((s) => !taken.includes(s));
          setTimeSlot(nextFree || '');
        }
      })
      .catch(() => {
        if (active) setBookedSlots([]);
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [preferredDate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!timeSlot) {
      setError('Please select an available time slot.');
      return;
    }
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          meetingType,
          preferredDate,
          timeSlot,
          projectBrief,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to reserve consultation.');
      }
      setConfirmation(data.booking);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to book consultation.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="bg-[#F4F1EA] min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-2xl mx-auto bg-white border border-[#A6A49E]/40 p-10 md:p-14 space-y-8">
          <div className="flex items-center gap-3 text-[#777C68]">
            <CheckCircle2 className="w-6 h-6" />
            <span className="text-xs tracking-[0.08em]">Consultation Requested</span>
          </div>
          <h1 className="font-editorial text-4xl md:text-5xl text-[#171717]">
            We look forward to speaking with you, {confirmation.fullName}.
          </h1>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#A6A49E]/35 text-sm">
            <div>
              <dt className="text-xs text-[#777C68] mb-1">Meeting Format</dt>
              <dd className="text-[#171717] font-medium">{confirmation.meetingType}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#777C68] mb-1">Scheduled Date</dt>
              <dd className="font-tabular text-[#171717] font-medium">
                {confirmation.preferredDate}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#777C68] mb-1">Preferred Time</dt>
              <dd className="font-tabular text-[#171717] font-medium">{confirmation.timeSlot}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#777C68] mb-1">Confirmation Email</dt>
              <dd className="text-[#171717]">{confirmation.email}</dd>
            </div>
          </dl>
          <p className="text-sm text-[#171717]/75 leading-relaxed">
            Our studio coordinator will send a calendar invitation and preparation dossier within
            one business day.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="px-6 py-3 bg-[#171717] text-[#F4F1EA] text-xs font-medium tracking-[0.05em] hover:bg-[#777C68] transition-colors cursor-pointer"
            >
              Browse Portfolio
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmation(null);
                setProjectBrief('');
              }}
              className="px-6 py-3 border border-[#171717] text-[#171717] text-xs font-medium tracking-[0.05em] hover:bg-[#171717] hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              Schedule Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F1EA] min-h-screen pt-28 md:pt-36 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#A6A49E]/45">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs tracking-[0.08em] text-[#777C68]">Private Consultation</p>
            <h1 className="font-editorial text-5xl md:text-6xl leading-[1.03] text-[#171717]">
              Reserve a Studio Session
            </h1>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm md:text-[15px] leading-relaxed text-[#171717]/75 max-w-md">
              Meet directly with our founding partners to review feasibility, site constraints,
              timeline, and architectural direction.
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          {/* Step 1 & 2: Format, Date, Slot */}
          <div className="lg:col-span-7 space-y-12">
            {/* Meeting Format */}
            <section className="space-y-5">
              <p className="text-xs text-[#777C68] tracking-[0.05em]">01. Select Meeting Format</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {MEETING_TYPES.map((option) => {
                  const selected = meetingType === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setMeetingType(option.value)}
                      className={`p-5 text-left border transition-colors cursor-pointer space-y-2 ${
                        selected
                          ? 'bg-[#171717] text-[#F4F1EA] border-[#171717]'
                          : 'bg-white text-[#171717] border-[#A6A49E]/45 hover:border-[#171717]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-editorial text-xl">{option.value}</span>
                        <span
                          className={`font-tabular text-[11px] ${
                            selected ? 'text-[#A6A49E]' : 'text-[#777C68]'
                          }`}
                        >
                          {option.duration}
                        </span>
                      </div>
                      <p
                        className={`text-xs leading-relaxed ${
                          selected ? 'text-[#A6A49E]' : 'text-[#171717]/65'
                        }`}
                      >
                        {option.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Date & Time Slot */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5 space-y-4">
                <label className="block space-y-3">
                  <span className="flex items-center gap-2 text-xs text-[#777C68] tracking-[0.05em]">
                    <Calendar className="w-3.5 h-3.5" />
                    02. Preferred Date
                  </span>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full bg-white border border-[#A6A49E]/60 px-4 py-3 text-sm font-tabular text-[#171717] focus:outline-none focus:border-[#171717]"
                  />
                </label>
              </div>

              <div className="md:col-span-7 space-y-4">
                <p className="flex items-center gap-2 text-xs text-[#777C68] tracking-[0.05em]">
                  <Clock className="w-3.5 h-3.5" />
                  03. Available Time Slots (CET)
                </p>
                {loadingSlots ? (
                  <p className="text-xs text-[#171717]/60 py-3">Checking studio calendar...</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {TIME_SLOTS.map((slot) => {
                      const reserved = bookedSlots.includes(slot);
                      const active = timeSlot === slot && !reserved;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={reserved}
                          onClick={() => setTimeSlot(slot)}
                          className={`py-3 px-3 text-xs font-tabular border transition-colors whitespace-nowrap shrink-0 ${
                            reserved
                              ? 'border-[#A6A49E]/30 text-[#A6A49E] line-through cursor-not-allowed bg-[#F4F1EA]'
                              : active
                                ? 'bg-[#777C68] text-[#F4F1EA] border-[#777C68] cursor-pointer'
                                : 'bg-white text-[#171717] border-[#A6A49E]/50 hover:border-[#171717] cursor-pointer'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Step 4: Client Details */}
          <div className="lg:col-span-5 bg-white border border-[#A6A49E]/35 p-8 md:p-10 space-y-6 h-fit">
            <p className="text-xs text-[#777C68] tracking-[0.05em]">04. Your Details</p>

            {error && (
              <div
                role="alert"
                className="p-3.5 bg-[#FDF2F2] border border-[#B91C1C]/30 text-xs text-[#991B1B]"
              >
                {error}
              </div>
            )}

            <div className="space-y-5">
              <label className="block space-y-1.5">
                <span className="text-xs text-[#171717]/75">Full Name *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jonas Weber"
                  className="w-full border-b border-[#A6A49E] py-2 text-sm focus:outline-none focus:border-[#171717]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#171717]/75">Email Address *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jonas@domain.com"
                  className="w-full border-b border-[#A6A49E] py-2 text-sm focus:outline-none focus:border-[#171717]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#171717]/75">Phone Number</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+41 44 000 00 00"
                  className="w-full border-b border-[#A6A49E] py-2 text-sm focus:outline-none focus:border-[#171717]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#171717]/75">Brief Project Notes</span>
                <textarea
                  rows={3}
                  value={projectBrief}
                  onChange={(e) => setProjectBrief(e.target.value)}
                  placeholder="Location, approximate scale, or goals for our conversation..."
                  className="w-full border-b border-[#A6A49E] py-2 text-sm focus:outline-none focus:border-[#171717] resize-y"
                />
              </label>
            </div>

            <div className="pt-4 border-t border-[#A6A49E]/30 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#171717]/70">
                <span>{meetingType}</span>
                <span className="font-tabular">
                  {preferredDate} · {timeSlot || '—'}
                </span>
              </div>
              <button
                type="submit"
                disabled={submitting || !timeSlot}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#171717] text-[#F4F1EA] py-3.5 text-xs font-medium tracking-[0.06em] hover:bg-[#777C68] transition-colors disabled:opacity-55 cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting ? 'Confirming Reservation...' : 'Confirm Consultation Request'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

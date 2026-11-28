import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Globe,
  Mail,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  VENUE_OPTIONS,
  VenueKey,
} from '../data/marketForceData';

interface LeadCaptureSectionProps {
  selectedVenues: VenueKey[];
  onToggleVenue: (venue: VenueKey) => void;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  location?: string;
}

const AVAILABILITY_OPTIONS = [
  'Weekdays & Weekends (Most Flexible)',
  'Weekdays Only',
  'Evenings & Weekends',
  'Weekends Only',
];

export function LeadCaptureSection({
  selectedVenues,
  onToggleVenue,
}: LeadCaptureSectionProps) {
  const [weeklyAssignments, setWeeklyAssignments] = useState<number>(4);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    availability: AVAILABILITY_OPTIONS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const monthlyAssignments = weeklyAssignments * 4;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!values.location.trim()) {
      nextErrors.location = 'Enter your city and state or province.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const code = `BARE-${String(Math.floor(100000 + Math.random() * 900000))}`;
      setIsSubmitting(false);
      setSubmittedRef(code);
    }, 350);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setValues({
      fullName: '',
      email: '',
      phone: '',
      location: '',
      availability: AVAILABILITY_OPTIONS[0],
      notes: '',
    });
  };

  const selectedVenueLabels = VENUE_OPTIONS.filter((v) =>
    selectedVenues.includes(v.id)
  ).map((v) => v.label);

  return (
    <section id="register" className="py-16 lg:py-24 bg-[#182026] text-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Cols: Schedule Control & Evaluator Readiness */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#F28B44] mb-2">
                04. Register Today for More Opportunities!
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Set your own pace across North America’s leading venues.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#CFD5DC] leading-relaxed">
                If you have qualifications as mentioned above, consider registering your
                interest here. Enjoy full control over dates, deadlines, payments, and
                workload.
              </p>
            </div>

            {/* Interactive Weekly Workload Planner */}
            <div className="bg-[#212B33] border border-white/10 rounded-xl p-6 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="weekly-assignments"
                    className="text-sm font-medium text-white"
                  >
                    Desired Assignments per Week
                  </label>
                  <span className="font-mono text-base font-semibold text-[#F28B44] tabular-nums">
                    {weeklyAssignments} / wk
                  </span>
                </div>
                <input
                  id="weekly-assignments"
                  type="range"
                  min={1}
                  max={12}
                  step={1}
                  value={weeklyAssignments}
                  onChange={(e) => setWeeklyAssignments(Number(e.target.value))}
                  className="w-full accent-[#E86A17] cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#9BA6B2] tabular-nums">
                  <span>1</span>
                  <span>4</span>
                  <span>8</span>
                  <span>12</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs text-[#9BA6B2]">
                    Monthly Visits Target
                  </span>
                  <span className="font-mono text-2xl font-bold text-white tabular-nums">
                    {monthlyAssignments}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#9BA6B2]">
                    Selected Venues
                  </span>
                  <span className="font-mono text-2xl font-bold text-white tabular-nums">
                    {selectedVenues.length}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-[#CFD5DC]">
                <p className="font-semibold text-white">
                  What qualifies a great Market Force &amp; BARE evaluator:
                </p>
                <p>· Strong attention to detail and accurate recall</p>
                <p>· Objective, articulate written reporting</p>
                <p>· Reliable adherence to visit windows and deadlines</p>
              </div>
            </div>

            {/* Contact Strip */}
            <div className="space-y-3 text-sm text-[#CFD5DC]">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#F28B44] shrink-0" aria-hidden="true" />
                <a
                  href="tel:8773299621"
                  className="font-mono font-medium text-white hover:text-[#F28B44] transition-colors"
                >
                  877.329.9621
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F28B44] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:info@marketforcenetwork.com"
                  className="text-white hover:text-[#F28B44] transition-colors"
                >
                  info@marketforcenetwork.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-[#F28B44] shrink-0" aria-hidden="true" />
                <a
                  href="https://marketforcenetwork.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-white hover:text-[#F28B44] transition-colors"
                >
                  www.marketforcenetwork.com
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Evaluator Registration Form */}
          <div className="lg:col-span-7 bg-white text-[#1C2127] rounded-xl p-6 sm:p-8 lg:p-10">
            {submittedRef ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#668E39]/15 flex items-center justify-center shrink-0">
                    <CheckCircle2
                      className="w-6 h-6 text-[#4D7026]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#4D7026] tabular-nums">
                      Registration ID: {submittedRef}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#1C2127]">
                      Your Evaluator Interest Has Been Registered
                    </h3>
                    <p className="mt-2 text-sm text-[#4A525B] leading-relaxed">
                      Thank you, {values.fullName}. We have logged your mystery shopper
                      profile for <span className="font-semibold">{values.location}</span>{' '}
                      and sent onboarding details to{' '}
                      <span className="font-semibold text-[#1C2127]">
                        {values.email}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <div className="bg-[#F3F2EE] border border-[#E4E2DA] rounded-lg p-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#E4E2DA] pb-2">
                    <span className="text-[#5A626A]">Target Weekly Pace</span>
                    <span className="font-mono font-semibold text-[#1C2127] tabular-nums">
                      {weeklyAssignments} assignments / wk ({monthlyAssignments} / mo)
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E4E2DA] pb-2">
                    <span className="text-[#5A626A]">Availability</span>
                    <span className="font-semibold text-[#1C2127]">
                      {values.availability}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5A626A]">Preferred Venues</span>
                    <span className="font-semibold text-[#1C2127] text-right">
                      {selectedVenueLabels.length > 0
                        ? selectedVenueLabels.join(', ')
                        : 'Open to all venues'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Register Another Profile</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#E4E2DA]">
                  <h3 className="font-display text-2xl font-bold text-[#1C2127]">
                    Register Your Interest
                  </h3>
                  <p className="mt-1 text-sm text-[#4A525B]">
                    If you have qualifications as mentioned above, complete your details
                    below for certification and upcoming assignments near you.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="eval-name"
                      className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="eval-name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Alex Rivera"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008] ${
                        errors.fullName ? 'border-[#B91C1C]' : 'border-[#D4D1C7]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="eval-email"
                      className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="eval-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="alex.rivera@email.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008] ${
                        errors.email ? 'border-[#B91C1C]' : 'border-[#D4D1C7]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="eval-phone"
                      className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="eval-phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => {
                        setValues({ ...values, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="(555) 234-8910"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008] ${
                        errors.phone ? 'border-[#B91C1C]' : 'border-[#D4D1C7]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="eval-location"
                      className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                    >
                      City &amp; State / Province *
                    </label>
                    <input
                      id="eval-location"
                      type="text"
                      required
                      value={values.location}
                      onChange={(e) => {
                        setValues({ ...values, location: e.target.value });
                        if (errors.location) setErrors({ ...errors, location: undefined });
                      }}
                      placeholder="Austin, TX"
                      aria-invalid={Boolean(errors.location)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008] ${
                        errors.location ? 'border-[#B91C1C]' : 'border-[#D4D1C7]'
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="eval-availability"
                    className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                  >
                    Preferred Schedule Availability
                  </label>
                  <select
                    id="eval-availability"
                    value={values.availability}
                    onChange={(e) =>
                      setValues({ ...values, availability: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D1C7] bg-[#FAF9F6] text-[#1C2127] focus:outline-2 focus:outline-[#C85008]"
                  >
                    {AVAILABILITY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Venues Checkboxes */}
                <div>
                  <span className="block text-sm font-semibold text-[#1C2127] mb-2">
                    Venues You Are Interested In Evaluating
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {VENUE_OPTIONS.map((venue) => {
                      const checked = selectedVenues.includes(venue.id);
                      return (
                        <label
                          key={venue.id}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#FAF9F6] border-[#C85008] text-[#1C2127]'
                              : 'bg-white border-[#E4E2DA] text-[#4A525B] hover:border-[#BDB9AE]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleVenue(venue.id)}
                            className="accent-[#C85008] w-4 h-4 rounded shrink-0"
                          />
                          <span className="truncate">{venue.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="eval-notes"
                    className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                  >
                    Prior Customer Service or Evaluation Experience (Optional)
                  </label>
                  <textarea
                    id="eval-notes"
                    rows={2}
                    value={values.notes}
                    onChange={(e) => setValues({ ...values, notes: e.target.value })}
                    placeholder="Share any relevant observation, hospitality, retail, or quality-assurance experience."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D1C7] bg-[#FAF9F6] text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-7 py-3.5 text-base font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? 'Submitting Registration...' : 'Register Today'}
                  </button>
                  <p className="text-xs text-[#5A626A]">
                    Free to join. Fair, democratic scheduling.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

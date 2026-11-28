import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Mail,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  ChannelKey,
  EVALUATION_CHANNELS,
  PDF_BRIEF_PATH,
  SOLUTIONS_LIST,
} from '../data/marketForceData';

interface LeadCaptureSectionProps {
  selectedSolutions: string[];
  onToggleSolution: (id: string) => void;
  preferredChannel: ChannelKey;
  onChangePreferredChannel: (channel: ChannelKey) => void;
}

interface FormValues {
  fullName: string;
  workEmail: string;
  company: string;
  phone: string;
  industry: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  company?: string;
  phone?: string;
}

const INDUSTRY_OPTIONS = [
  'Retail & Specialty',
  'Restaurant & QSR',
  'Grocery & Convenience',
  'Banking & Financial Services',
  'Hospitality & Travel',
  'Other Multi-Location Brand',
];

export function LeadCaptureSection({
  selectedSolutions,
  onToggleSolution,
  preferredChannel,
  onChangePreferredChannel,
}: LeadCaptureSectionProps) {
  const [locationCount, setLocationCount] = useState<number>(75);
  const [visitsPerMonth, setVisitsPerMonth] = useState<number>(2);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    workEmail: '',
    company: '',
    phone: '',
    industry: INDUSTRY_OPTIONS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const monthlyAudits = locationCount * visitsPerMonth;
  const quarterlyAudits = monthlyAudits * 3;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(values.workEmail.trim())) {
      nextErrors.workEmail = 'Enter a valid business email address.';
    }
    if (!values.company.trim()) {
      nextErrors.company = 'Enter your company or brand name.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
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
      const code = `MFI-${String(Math.floor(100000 + Math.random() * 900000))}`;
      setIsSubmitting(false);
      setSubmittedRef(code);
    }, 350);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setValues({
      fullName: '',
      workEmail: '',
      company: '',
      phone: '',
      industry: INDUSTRY_OPTIONS[0],
      notes: '',
    });
  };

  const activeChannelObj =
    EVALUATION_CHANNELS.find((c) => c.id === preferredChannel) ?? EVALUATION_CHANNELS[0];

  const selectedSolutionTitles = SOLUTIONS_LIST.filter((s) =>
    selectedSolutions.includes(s.id)
  ).map((s) => s.title);

  return (
    <section id="assess" className="py-16 lg:py-24 bg-[#182026] text-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Cols: Interactive Program Estimator & Direct Contact */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#F28B44] mb-2">
                04. Custom Program Estimator
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Build your multi-location mystery shopping scope.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#CFD5DC] leading-relaxed">
                Configure your footprint and evaluation cadence to estimate monthly
                audited coverage before speaking with a Market Force advisor.
              </p>
            </div>

            {/* Interactive Sliders */}
            <div className="bg-[#212B33] border border-white/10 rounded-xl p-6 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="location-range"
                    className="text-sm font-medium text-white"
                  >
                    Active Locations / Branches
                  </label>
                  <span className="font-mono text-base font-semibold text-[#F28B44] tabular-nums">
                    {locationCount.toLocaleString()}
                  </span>
                </div>
                <input
                  id="location-range"
                  type="range"
                  min={5}
                  max={1000}
                  step={5}
                  value={locationCount}
                  onChange={(e) => setLocationCount(Number(e.target.value))}
                  className="w-full accent-[#E86A17] cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#9BA6B2] tabular-nums">
                  <span>5</span>
                  <span>250</span>
                  <span>500</span>
                  <span>1,000+</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="cadence-range"
                    className="text-sm font-medium text-white"
                  >
                    Visits per Location / Month
                  </label>
                  <span className="font-mono text-base font-semibold text-[#5BC4D9] tabular-nums">
                    {visitsPerMonth} / mo
                  </span>
                </div>
                <input
                  id="cadence-range"
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={visitsPerMonth}
                  onChange={(e) => setVisitsPerMonth(Number(e.target.value))}
                  className="w-full accent-[#008698] cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#9BA6B2] tabular-nums">
                  <span>1</span>
                  <span>2</span>
                  <span>4</span>
                  <span>6</span>
                </div>
              </div>

              {/* Primary Evaluation Channel Selector */}
              <div>
                <span className="block text-sm font-medium text-white mb-2">
                  Primary Evaluation Channel
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {EVALUATION_CHANNELS.map((ch) => {
                    const active = ch.id === preferredChannel;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => onChangePreferredChannel(ch.id)}
                        className={`px-3 py-2 text-xs font-semibold rounded-md border text-left transition-colors cursor-pointer whitespace-nowrap truncate ${
                          active
                            ? 'bg-white text-[#1C2127] border-white'
                            : 'bg-[#182026] text-[#CFD5DC] border-white/15 hover:border-white/35'
                        }`}
                      >
                        {ch.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Calculated Output Summary */}
              <div className="pt-5 border-t border-white/10 grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs text-[#9BA6B2]">
                    Estimated Monthly Audits
                  </span>
                  <span className="font-mono text-2xl font-bold text-white tabular-nums">
                    {monthlyAudits.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#9BA6B2]">
                    Quarterly Sample Size
                  </span>
                  <span className="font-mono text-2xl font-bold text-white tabular-nums">
                    {quarterlyAudits.toLocaleString()}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#B6BEC7]">
                Includes 100% assignment result auditing and online portal reporting.
              </p>
            </div>

            {/* Direct Contact Strip from PDF */}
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
                  href="mailto:more-info@marketforce.com"
                  className="text-white hover:text-[#F28B44] transition-colors"
                >
                  more-info@marketforce.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-[#5BC4D9] shrink-0" aria-hidden="true" />
                <a
                  href={PDF_BRIEF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-white/30 hover:decoration-[#5BC4D9] text-white transition-colors"
                >
                  Download Mystery Shopping Solution Brief (PDF)
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Conversion Lead Capture Form */}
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
                      Confirmation Reference: {submittedRef}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#1C2127]">
                      Your Brand Assessment Request Is Confirmed
                    </h3>
                    <p className="mt-2 text-sm text-[#4A525B] leading-relaxed">
                      Thank you, {values.fullName}. A Market Force advisor specializing in{' '}
                      <span className="font-semibold text-[#1C2127]">
                        {values.industry}
                      </span>{' '}
                      will reach out to{' '}
                      <span className="font-semibold text-[#1C2127]">
                        {values.workEmail}
                      </span>{' '}
                      within one business day with a tailored proposal.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F3F2EE] border border-[#E4E2DA] rounded-lg p-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#E4E2DA] pb-2">
                    <span className="text-[#5A626A]">Brand / Company</span>
                    <span className="font-semibold text-[#1C2127]">{values.company}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E4E2DA] pb-2">
                    <span className="text-[#5A626A]">Estimated Monthly Volume</span>
                    <span className="font-mono font-semibold text-[#1C2127] tabular-nums">
                      {monthlyAudits.toLocaleString()} audits ({locationCount} locations)
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E4E2DA] pb-2">
                    <span className="text-[#5A626A]">Primary Channel</span>
                    <span className="font-semibold text-[#1C2127]">
                      {activeChannelObj.label}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5A626A]">Selected Solutions</span>
                    <span className="font-semibold text-[#1C2127] text-right">
                      {selectedSolutionTitles.length > 0
                        ? selectedSolutionTitles.join(', ')
                        : 'Core Mystery Shopping'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={PDF_BRIEF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] transition-colors"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Open Solution Point of View PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#1C2127] bg-[#F3F2EE] rounded-md hover:bg-[#E7E5DD] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Another Scope</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#E4E2DA]">
                  <h3 className="font-display text-2xl font-bold text-[#1C2127]">
                    Request Your Brand Compliance Assessment
                  </h3>
                  <p className="mt-1 text-sm text-[#4A525B]">
                    Receive a custom questionnaire blueprint and pricing estimate for{' '}
                    <span className="font-mono font-semibold text-[#1C2127] tabular-nums">
                      {locationCount.toLocaleString()}
                    </span>{' '}
                    locations.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Jordan Vance"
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
                      htmlFor="lead-email"
                      className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={values.workEmail}
                      onChange={(e) => {
                        setValues({ ...values, workEmail: e.target.value });
                        if (errors.workEmail)
                          setErrors({ ...errors, workEmail: undefined });
                      }}
                      placeholder="jvance@brandgroup.com"
                      aria-invalid={Boolean(errors.workEmail)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008] ${
                        errors.workEmail ? 'border-[#B91C1C]' : 'border-[#D4D1C7]'
                      }`}
                    />
                    {errors.workEmail && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.workEmail}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-company"
                      className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                    >
                      Company / Brand Name *
                    </label>
                    <input
                      id="lead-company"
                      type="text"
                      required
                      value={values.company}
                      onChange={(e) => {
                        setValues({ ...values, company: e.target.value });
                        if (errors.company) setErrors({ ...errors, company: undefined });
                      }}
                      placeholder="Northgate Retail Group"
                      aria-invalid={Boolean(errors.company)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008] ${
                        errors.company ? 'border-[#B91C1C]' : 'border-[#D4D1C7]'
                      }`}
                    />
                    {errors.company && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.company}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => {
                        setValues({ ...values, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="(877) 555-0194"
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
                </div>

                <div>
                  <label
                    htmlFor="lead-industry"
                    className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                  >
                    Primary Industry
                  </label>
                  <select
                    id="lead-industry"
                    value={values.industry}
                    onChange={(e) => setValues({ ...values, industry: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D1C7] bg-[#FAF9F6] text-[#1C2127] focus:outline-2 focus:outline-[#C85008]"
                  >
                    {INDUSTRY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Included Solutions Checkboxes */}
                <div>
                  <span className="block text-sm font-semibold text-[#1C2127] mb-2">
                    Included Solutions
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SOLUTIONS_LIST.map((sol) => {
                      const checked = selectedSolutions.includes(sol.id);
                      return (
                        <label
                          key={sol.id}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#FAF9F6] border-[#C85008] text-[#1C2127]'
                              : 'bg-white border-[#E4E2DA] text-[#4A525B] hover:border-[#BDB9AE]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggleSolution(sol.id)}
                            className="accent-[#C85008] w-4 h-4 rounded shrink-0"
                          />
                          <span className="truncate">{sol.title}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-notes"
                    className="block text-sm font-semibold text-[#1C2127] mb-1.5"
                  >
                    Compliance Priorities (Optional)
                  </label>
                  <textarea
                    id="lead-notes"
                    rows={2}
                    value={values.notes}
                    onChange={(e) => setValues({ ...values, notes: e.target.value })}
                    placeholder="E.g., franchise compliance consistency, upsell execution, or regional wait-time benchmarks."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D1C7] bg-[#FAF9F6] text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-7 py-3.5 text-base font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? 'Submitting Scope...' : 'Schedule Discovery Call'}
                  </button>
                  <p className="text-xs text-[#5A626A]">
                    100% confidential. No obligation.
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

import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  Globe,
  LogOut,
  Mail,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { VENUE_OPTIONS, VenueKey } from '../data/marketForceData';
import {
  isAuthorizedAdmin,
  markRegistrationReviewed,
  REGISTRATION_CONSTRAINTS,
  RegistrationRecord,
  signInWithGoogle,
  signOutAdmin,
  submitRegistrationToFirestore,
  subscribeToAuth,
  subscribeToRegistrations,
} from '../lib/firebase';
import { GoogleSignInButton } from './GoogleSignInButton';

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
  venues?: string;
  notes?: string;
  submit?: string;
}

const AVAILABILITY_OPTIONS = [...REGISTRATION_CONSTRAINTS.allowedAvailability];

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

  // Firebase Admin Viewer State (for reviewing saved Firestore submissions)
  const [authReady, setAuthReady] = useState(false);
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [adminAuthError, setAdminAuthError] = useState<string | null>(null);
  const [submissions, setSubmissions] = useState<RegistrationRecord[]>([]);
  const [updatingDocId, setUpdatingDocId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuth((user) => {
      setAdminUser(user);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const adminAuthorized = authReady && isAuthorizedAdmin(adminUser);

  useEffect(() => {
    if (!adminAuthorized) {
      setSubmissions([]);
      return;
    }
    const unsubscribe = subscribeToRegistrations(
      (rows) => {
        setSubmissions(rows);
        setAdminAuthError(null);
      },
      (err) => {
        setAdminAuthError(err.message);
      }
    );
    return () => unsubscribe();
  }, [adminAuthorized]);

  const monthlyAssignments = weeklyAssignments * 4;

  const selectedVenueLabels = VENUE_OPTIONS.filter((v) =>
    selectedVenues.includes(v.id)
  ).map((v) => v.label);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = values.fullName.trim();
    if (
      name.length < REGISTRATION_CONSTRAINTS.fullName.minLength ||
      name.length > REGISTRATION_CONSTRAINTS.fullName.maxLength
    ) {
      nextErrors.fullName = 'Enter your full name (2–100 characters).';
    }

    const email = values.email.trim();
    if (
      email.length < REGISTRATION_CONSTRAINTS.email.minLength ||
      email.length > REGISTRATION_CONSTRAINTS.email.maxLength ||
      !REGISTRATION_CONSTRAINTS.email.pattern.test(email)
    ) {
      nextErrors.email = 'Enter a valid email address.';
    }

    const phone = values.phone.trim();
    const digits = phone.replace(/\D/g, '');
    if (
      digits.length < 10 ||
      phone.length < REGISTRATION_CONSTRAINTS.phone.minLength ||
      phone.length > REGISTRATION_CONSTRAINTS.phone.maxLength
    ) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }

    const location = values.location.trim();
    if (
      location.length < REGISTRATION_CONSTRAINTS.location.minLength ||
      location.length > REGISTRATION_CONSTRAINTS.location.maxLength
    ) {
      nextErrors.location = 'Enter your city and state or province.';
    }

    if (selectedVenueLabels.length < 1) {
      nextErrors.venues = 'Select at least one venue you are interested in evaluating.';
    }

    if (values.notes.trim().length > REGISTRATION_CONSTRAINTS.notes.maxLength) {
      nextErrors.notes = `Keep experience notes under ${REGISTRATION_CONSTRAINTS.notes.maxLength} characters.`;
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitRegistrationToFirestore({
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        location: values.location,
        availability: values.availability,
        venues: selectedVenueLabels,
        weeklyAssignments,
        notes: values.notes,
      });
      setSubmittedRef(result.referenceId);
    } catch (err: unknown) {
      const rawMessage = err instanceof Error ? err.message : String(err);
      if (rawMessage.includes('Quota exceeded')) {
        setErrors({
          submit:
            'Daily database quota reached. Please try again tomorrow or contact info@marketforcenetwork.com.',
        });
      } else {
        setErrors({
          submit:
            'Unable to save your registration right now. Please double-check your entries and try again.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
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

  const handleAdminSignIn = async () => {
    setIsSigningIn(true);
    setAdminAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      setAdminAuthError(
        err instanceof Error ? err.message : 'Google sign-in failed.'
      );
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleAdminSignOut = async () => {
    await signOutAdmin();
    setAdminAuthError(null);
  };

  const handleMarkReviewed = async (docId: string) => {
    setUpdatingDocId(docId);
    try {
      await markRegistrationReviewed(docId);
    } catch (err: unknown) {
      setAdminAuthError(
        err instanceof Error ? err.message : 'Failed to update status.'
      );
    } finally {
      setUpdatingDocId(null);
    }
  };

  return (
    <section id="register" className="py-16 lg:py-24 bg-[#182026] text-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Cols: Workload Planner, Contact, and Admin Firestore Inbox */}
          <div className="lg:col-span-5 space-y-6">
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
            <div className="bg-[#212B33] border border-white/10 rounded-xl p-6 space-y-5">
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
                  min={REGISTRATION_CONSTRAINTS.weeklyAssignments.min}
                  max={REGISTRATION_CONSTRAINTS.weeklyAssignments.max}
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
            </div>

            {/* Admin Firebase Database Viewer */}
            <div className="bg-[#212B33] border border-white/10 rounded-xl p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Database className="w-4 h-4 text-[#5BC4D9]" aria-hidden="true" />
                    <span>Firebase Submissions Inbox</span>
                  </div>
                  <p className="mt-1 text-xs text-[#CFD5DC] leading-relaxed">
                    Form entries save directly to Cloud Firestore. Sign in as admin to
                    view live visitor registrations.
                  </p>
                </div>
                {adminUser && (
                  <button
                    type="button"
                    onClick={handleAdminSignOut}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/15 text-xs text-white transition-colors cursor-pointer shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                )}
              </div>

              {adminAuthError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg bg-[#991B1B]/40 border border-[#FCA5A5]/40 p-3 text-xs text-[#FECACA]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{adminAuthError}</span>
                </div>
              )}

              {!adminUser ? (
                <GoogleSignInButton
                  onClick={handleAdminSignIn}
                  disabled={isSigningIn}
                  label={isSigningIn ? 'Signing in...' : 'Admin Sign in with Google'}
                />
              ) : !adminAuthorized ? (
                <p className="text-xs text-[#FCA5A5]">
                  Signed in as {adminUser.email}. Only the authorized Marketforce admin
                  account can read stored applicant PII.
                </p>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#9BA6B2]">
                    <span>Connected · {adminUser.email}</span>
                    <span className="font-mono text-[#5BC4D9] tabular-nums">
                      {submissions.length} saved
                    </span>
                  </div>

                  {submissions.length === 0 ? (
                    <p className="text-xs text-[#CFD5DC] py-2">
                      No registrations recorded in Firestore yet. Submit the form on
                      the right to test it.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {submissions.map((row) => (
                        <div
                          key={row.id}
                          className="rounded-lg bg-[#182026] border border-white/10 p-3 text-xs space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-white">
                              {row.fullName}
                            </span>
                            <span className="font-mono text-[11px] text-[#5BC4D9] tabular-nums">
                              {row.referenceId}
                            </span>
                          </div>
                          <p className="text-[#CFD5DC]">
                            {row.email} · {row.phone}
                          </p>
                          <p className="text-[#9BA6B2]">
                            {row.location} · {row.venues.join(', ')}
                          </p>
                          <div className="pt-1 flex items-center justify-between gap-2">
                            <span className="text-[11px] text-[#9BA6B2] capitalize">
                              Status: {row.status}
                            </span>
                            {row.status === 'submitted' && (
                              <button
                                type="button"
                                onClick={() => handleMarkReviewed(row.id)}
                                disabled={updatingDocId === row.id}
                                className="px-2.5 py-1 rounded bg-[#00768E] hover:bg-[#006175] text-white text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-60"
                              >
                                {updatingDocId === row.id
                                  ? 'Updating...'
                                  : 'Mark Reviewed'}
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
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

          {/* Right 7 Cols: Focused "Register Your Interest" Form Connected to Firebase */}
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
                      Registration ID: {submittedRef} · Saved to Firebase
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#1C2127]">
                      Your Evaluator Interest Has Been Registered
                    </h3>
                    <p className="mt-2 text-sm text-[#4A525B] leading-relaxed">
                      Thank you, {values.fullName}. Your registration for{' '}
                      <span className="font-semibold">{values.location}</span> has been
                      saved to our database, and onboarding details will be sent to{' '}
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
                      {selectedVenueLabels.join(', ')}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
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
                    Complete your details below for certification and upcoming
                    assignments near you.
                  </p>
                </div>

                {errors.submit && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-lg bg-[#FEF2F2] border border-[#FECACA] p-3.5 text-xs font-medium text-[#B91C1C]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errors.submit}</span>
                  </div>
                )}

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
                      maxLength={REGISTRATION_CONSTRAINTS.fullName.maxLength}
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName)
                          setErrors({ ...errors, fullName: undefined });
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
                      maxLength={REGISTRATION_CONSTRAINTS.email.maxLength}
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
                      maxLength={REGISTRATION_CONSTRAINTS.phone.maxLength}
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
                      maxLength={REGISTRATION_CONSTRAINTS.location.maxLength}
                      value={values.location}
                      onChange={(e) => {
                        setValues({ ...values, location: e.target.value });
                        if (errors.location)
                          setErrors({ ...errors, location: undefined });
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

                <div>
                  <span className="block text-sm font-semibold text-[#1C2127] mb-2">
                    Venues You Are Interested In Evaluating *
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
                            onChange={() => {
                              onToggleVenue(venue.id);
                              if (errors.venues)
                                setErrors({ ...errors, venues: undefined });
                            }}
                            className="accent-[#C85008] w-4 h-4 rounded shrink-0"
                          />
                          <span className="truncate">{venue.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.venues && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.venues}</span>
                    </p>
                  )}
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
                    maxLength={REGISTRATION_CONSTRAINTS.notes.maxLength}
                    value={values.notes}
                    onChange={(e) => {
                      setValues({ ...values, notes: e.target.value });
                      if (errors.notes) setErrors({ ...errors, notes: undefined });
                    }}
                    placeholder="Share any relevant observation, hospitality, retail, or quality-assurance experience."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4D1C7] bg-[#FAF9F6] text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008]"
                  />
                  {errors.notes && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.notes}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-7 py-3.5 text-base font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? 'Saving Registration...' : 'Register Today'}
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

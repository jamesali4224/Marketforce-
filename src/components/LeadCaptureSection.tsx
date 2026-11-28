import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  ExternalLink,
  Globe,
  Mail,
  Phone,
} from 'lucide-react';
import { VenueKey } from '../data/marketForceData';
import {
  buildFormFromUrl,
  CreatedGoogleForm,
  createEvaluatorGoogleForm,
  fetchGoogleFormResponses,
  FormApplicantResponse,
  getAccessToken,
  getGoogleFormEmbedUrl,
  googleSignIn,
  initAuth,
  logout,
} from '../lib/googleWorkspace';
import { GoogleFormSheetPanel } from './GoogleFormSheetPanel';
import { GoogleSignInButton } from './GoogleSignInButton';
import {
  WorkspaceConfirmModal,
  WorkspaceConfirmRequest,
} from './WorkspaceConfirmModal';

interface LeadCaptureSectionProps {
  selectedVenues: VenueKey[];
  onToggleVenue: (venue: VenueKey) => void;
}

const FORM_STORAGE_KEY = 'mf_published_form_config';

function readStoredForm(): CreatedGoogleForm | null {
  try {
    const raw = window.localStorage.getItem(FORM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CreatedGoogleForm) : null;
  } catch {
    return null;
  }
}

function writeStoredForm(value: CreatedGoogleForm | null) {
  try {
    if (value === null) {
      window.localStorage.removeItem(FORM_STORAGE_KEY);
    } else {
      window.localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota or privacy restrictions
  }
}

export function LeadCaptureSection({
  selectedVenues,
}: LeadCaptureSectionProps) {
  const [weeklyAssignments, setWeeklyAssignments] = useState<number>(4);
  const [createdForm, setCreatedForm] = useState<CreatedGoogleForm | null>(() =>
    readStoredForm()
  );
  const [existingFormUrlInput, setExistingFormUrlInput] = useState('');
  const [formLinkError, setFormLinkError] = useState<string | null>(null);

  // Google Workspace Auth & Forms State
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);
  const [workspaceStatus, setWorkspaceStatus] = useState<string | null>(null);
  const [formResponses, setFormResponses] = useState<FormApplicantResponse[]>([]);

  const [confirmRequest, setConfirmRequest] =
    useState<WorkspaceConfirmRequest | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser) => {
        setUser(authedUser);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const monthlyAssignments = weeklyAssignments * 4;

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setWorkspaceError(null);
    setWorkspaceStatus(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setNeedsAuth(false);
        setWorkspaceStatus(
          'Signed in with Google. Click "Create Google Form" to publish your application form.'
        );
      }
    } catch (err: any) {
      setWorkspaceError(err?.message || 'Google sign-in failed. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setNeedsAuth(true);
    setWorkspaceStatus(null);
    setWorkspaceError(null);
  };

  const requireToken = (): string | null => {
    const token = getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      setWorkspaceError('Your Google session expired. Please sign in with Google again.');
      return null;
    }
    return token;
  };

  const handleRequestCreateForm = () => {
    setWorkspaceError(null);
    setConfirmRequest({
      title: 'Create Mystery Shopper Google Form?',
      description:
        'This will create a live Google Form in your Google account for the mystery shopper application process.',
      details: [
        'Creates Google Form: "Marketforce Mystery Shopper Application" with 8 application fields',
        'Includes Retail Stores, Banks, Gas Stations, and Post Office venue choices',
        'Embeds the live Google Form directly on this landing page for visitors',
      ],
      confirmLabel: 'Create Google Form',
      onConfirm: async () => {
        const token = requireToken();
        if (!token) {
          setConfirmRequest(null);
          return;
        }
        setIsBusy(true);
        setWorkspaceError(null);
        try {
          const form = await createEvaluatorGoogleForm(token);
          setCreatedForm(form);
          writeStoredForm(form);
          setFormResponses([]);
          setWorkspaceStatus('Published live Mystery Shopper Google Form.');
          setConfirmRequest(null);
        } catch (err: any) {
          setWorkspaceError(err?.message || 'Failed to create Google Form.');
          setConfirmRequest(null);
        } finally {
          setIsBusy(false);
        }
      },
    });
  };

  const handleEmbedExistingForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormLinkError(null);
    try {
      const linkedForm = buildFormFromUrl(existingFormUrlInput);
      setCreatedForm(linkedForm);
      writeStoredForm(linkedForm);
      setExistingFormUrlInput('');
      setWorkspaceStatus('Embedded Google Form for visitor mystery shopper applications.');
    } catch (err: any) {
      setFormLinkError(err?.message || 'Enter a valid Google Form URL.');
    }
  };

  const handleClearSavedForm = () => {
    setCreatedForm(null);
    setFormResponses([]);
    writeStoredForm(null);
    setWorkspaceStatus(null);
  };

  const handleRefreshResponses = async () => {
    if (!createdForm || createdForm.formId === 'external-form') return;
    const token = requireToken();
    if (!token) return;

    setIsBusy(true);
    setWorkspaceError(null);
    try {
      const responses = await fetchGoogleFormResponses(token, createdForm.formId);
      setFormResponses(responses);
      setWorkspaceStatus(
        `Loaded ${responses.length} submission(s) from your Google Form.`
      );
    } catch (err: any) {
      setWorkspaceError(err?.message || 'Could not load Google Form responses.');
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <section id="register" className="py-16 lg:py-24 bg-[#182026] text-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Cols: Intro, Google Form Setup, Weekly Planner, Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#F28B44] mb-2">
                04. Mystery Shopper Application Process
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Apply today to join our mystery shopper network.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#CFD5DC] leading-relaxed">
                Submit your information through our Google Form to begin
                certification. Enjoy full control over dates, deadlines, payments, and
                workload.
              </p>
            </div>

            {/* Google Form Setup Panel */}
            <GoogleFormSheetPanel
              user={user}
              needsAuth={needsAuth}
              isLoggingIn={isLoggingIn}
              onLogin={handleLogin}
              onLogout={handleLogout}
              createdForm={createdForm}
              formResponses={formResponses}
              isBusy={isBusy}
              workspaceError={workspaceError}
              workspaceStatus={workspaceStatus}
              onRequestCreateForm={handleRequestCreateForm}
              onRefreshResponses={handleRefreshResponses}
              onClearSavedForm={handleClearSavedForm}
            />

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

          {/* Right 7 Cols: Embedded Google Form Only */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white text-[#1C2127] rounded-xl p-6 sm:p-8 lg:p-10">
              {createdForm ? (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E4E2DA]">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#1C2127]">
                        {createdForm.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#4A525B]">
                        Complete and submit your mystery shopper application directly in
                        the Google Form below.
                      </p>
                    </div>
                    <a
                      href={createdForm.responderUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] transition-colors whitespace-nowrap"
                    >
                      <span>Open Google Form</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="rounded-lg border border-[#E4E2DA] overflow-hidden bg-[#FAF9F6]">
                    <iframe
                      title="Marketforce Mystery Shopper Application Google Form"
                      src={getGoogleFormEmbedUrl(createdForm.responderUri)}
                      className="w-full h-[680px] border-0"
                    >
                      Loading Google Form…
                    </iframe>
                  </div>
                </div>
              ) : (
                <div className="py-4 space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#1C2127]">
                      Publish Your Mystery Shopper Google Form
                    </h3>
                    <p className="mt-2 text-sm text-[#4A525B] leading-relaxed">
                      Create a live Google Form for your mystery shopper application
                      process in one click, or paste an existing Google Form link so
                      visitors can submit right on this page.
                    </p>
                  </div>

                  {/* Option 1: 1-Click Google Form Generator */}
                  <div className="rounded-lg bg-[#FAF9F6] border border-[#E4E2DA] p-5 space-y-4">
                    <span className="block font-mono text-xs font-semibold text-[#C85008]">
                      Option 01 · Generate New Google Form
                    </span>
                    <p className="text-xs text-[#4A525B] leading-relaxed">
                      Creates a Google Form titled{' '}
                      <span className="font-semibold text-[#1C2127]">
                        Marketforce Mystery Shopper Application
                      </span>{' '}
                      with fields for Full Name, Email, Phone, Location, Availability,
                      Venues (Retail Stores, Banks, Gas Stations, Post Office), and
                      Experience.
                    </p>

                    {needsAuth || !user ? (
                      <GoogleSignInButton
                        onClick={handleLogin}
                        disabled={isLoggingIn}
                        label={
                          isLoggingIn
                            ? 'Connecting Google...'
                            : 'Sign in with Google to Create Form'
                        }
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={handleRequestCreateForm}
                        disabled={isBusy}
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {isBusy
                          ? 'Creating Google Form...'
                          : 'Create Live Mystery Shopper Google Form'}
                      </button>
                    )}
                  </div>

                  {/* Option 2: Paste Existing Google Form URL */}
                  <form
                    onSubmit={handleEmbedExistingForm}
                    className="rounded-lg bg-[#FAF9F6] border border-[#E4E2DA] p-5 space-y-3"
                  >
                    <label
                      htmlFor="existing-google-form-url"
                      className="block font-mono text-xs font-semibold text-[#00768E]"
                    >
                      Option 02 · Embed Existing Google Form Link
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        id="existing-google-form-url"
                        type="url"
                        value={existingFormUrlInput}
                        onChange={(e) => {
                          setExistingFormUrlInput(e.target.value);
                          if (formLinkError) setFormLinkError(null);
                        }}
                        placeholder="https://docs.google.com/forms/d/e/.../viewform"
                        className="flex-1 px-3.5 py-2.5 text-sm rounded-md border border-[#D4D1C7] bg-white text-[#1C2127] placeholder:text-[#848C94] focus:outline-2 focus:outline-[#C85008]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1C2127] rounded-md hover:bg-[#33373A] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Embed Form
                      </button>
                    </div>
                    {formLinkError && (
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{formLinkError}</span>
                      </p>
                    )}
                  </form>
                </div>
              )}
            </div>

            {/* Optional Google Form Responses Table (when refreshed by signed-in owner) */}
            {formResponses.length > 0 && (
              <div className="bg-[#212B33] border border-white/10 rounded-xl p-5">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <h4 className="font-display text-sm font-bold text-white">
                    Recent Google Form Applicants
                  </h4>
                  <span className="font-mono text-xs text-[#5BC4D9] tabular-nums">
                    {formResponses.length} total
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-[#CFD5DC]">
                    <thead>
                      <tr className="border-b border-white/10 text-[#9BA6B2]">
                        <th className="py-2 pr-3 font-medium">Name</th>
                        <th className="py-2 pr-3 font-medium">Email</th>
                        <th className="py-2 pr-3 font-medium">Location</th>
                        <th className="py-2 font-medium">Venues</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {formResponses.slice(-5).map((row) => (
                        <tr key={row.responseId}>
                          <td className="py-2 pr-3 text-white">{row.fullName}</td>
                          <td className="py-2 pr-3">{row.email}</td>
                          <td className="py-2 pr-3">{row.location}</td>
                          <td className="py-2 max-w-[200px] truncate">{row.venues}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Explicit Confirmation Modal for Google Form Creation */}
      <WorkspaceConfirmModal
        request={confirmRequest}
        isProcessing={isBusy}
        onCancel={() => setConfirmRequest(null)}
      />
    </section>
  );
}

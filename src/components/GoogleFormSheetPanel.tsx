import React, { useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  FileText,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import {
  CreatedGoogleForm,
  FormApplicantResponse,
} from '../lib/googleWorkspace';
import { GoogleSignInButton } from './GoogleSignInButton';

interface GoogleFormSheetPanelProps {
  user: User | null;
  needsAuth: boolean;
  isLoggingIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
  createdForm: CreatedGoogleForm | null;
  formResponses: FormApplicantResponse[];
  isBusy: boolean;
  workspaceError: string | null;
  workspaceStatus: string | null;
  onRequestCreateForm: () => void;
  onRefreshResponses: () => void;
  onClearSavedForm: () => void;
}

export function GoogleFormSheetPanel({
  user,
  needsAuth,
  isLoggingIn,
  onLogin,
  onLogout,
  createdForm,
  formResponses,
  isBusy,
  workspaceError,
  workspaceStatus,
  onRequestCreateForm,
  onRefreshResponses,
  onClearSavedForm,
}: GoogleFormSheetPanelProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const handleCopyResponderUrl = async () => {
    if (!createdForm?.responderUri) return;
    try {
      await navigator.clipboard.writeText(createdForm.responderUri);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  return (
    <div className="bg-[#212B33] border border-white/10 rounded-xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <FileText className="w-4 h-4 text-[#5BC4D9]" aria-hidden="true" />
            <span>Google Form Setup</span>
          </div>
        </div>

        {!needsAuth && user && (
          <div className="flex items-center gap-2 text-xs text-[#CFD5DC]">
            <span className="truncate max-w-[170px] font-medium text-white">
              {user.email || user.displayName}
            </span>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer"
              title="Sign out of Google"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        )}
      </div>

      {workspaceError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg bg-[#991B1B]/40 border border-[#FCA5A5]/40 p-3 text-xs text-[#FECACA]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{workspaceError}</span>
        </div>
      )}

      {workspaceStatus && (
        <div
          role="status"
          className="rounded-lg bg-[#00768E]/25 border border-[#5BC4D9]/35 px-3 py-2 text-xs text-[#E0F5F9]"
        >
          {workspaceStatus}
        </div>
      )}

      {needsAuth || !user ? (
        <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <GoogleSignInButton
            onClick={onLogin}
            disabled={isLoggingIn}
            label={isLoggingIn ? 'Connecting Google...' : 'Sign in with Google'}
          />
          <span className="text-[11px] text-[#9BA6B2]">
            Sign in to generate a Google Form in your account
          </span>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onRequestCreateForm}
            disabled={isBusy}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
          >
            {createdForm ? 'Create New Google Form' : 'Create Google Form'}
          </button>

          {createdForm && createdForm.formId !== 'external-form' && (
            <button
              type="button"
              onClick={onRefreshResponses}
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#00768E] rounded-md hover:bg-[#006175] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Refresh Responses ({formResponses.length})
              </span>
            </button>
          )}
        </div>
      )}

      {createdForm && (
        <div className="rounded-lg bg-[#182026] border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#CFD5DC]">Live Google Form</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopyResponderUrl}
              className="inline-flex items-center gap-1 text-[#5BC4D9] hover:underline cursor-pointer"
            >
              {copiedUrl ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied link</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy visitor link</span>
                </>
              )}
            </button>
            <a
              href={createdForm.responderUri}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#F28B44] hover:underline"
            >
              <span>Open Form</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClearSavedForm}
              className="text-[#9BA6B2] hover:text-white cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

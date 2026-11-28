import React, { useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import {
  CreatedGoogleForm,
  CreatedGoogleSheet,
  SheetLeadRow,
} from '../lib/googleWorkspace';
import { GoogleSignInButton } from './GoogleSignInButton';

interface GoogleFormSheetPanelProps {
  user: User | null;
  needsAuth: boolean;
  isLoggingIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
  createdForm: CreatedGoogleForm | null;
  createdSheet: CreatedGoogleSheet | null;
  sheetRows: SheetLeadRow[];
  isBusy: boolean;
  workspaceError: string | null;
  workspaceStatus: string | null;
  onRequestCreateFormAndSheet: () => void;
  onRequestConnectExistingSheet: (sheetUrlOrId: string) => void;
  onRequestSyncResponses: () => void;
  onRefreshSheetRows: () => void;
}

export function GoogleFormSheetPanel({
  user,
  needsAuth,
  isLoggingIn,
  onLogin,
  onLogout,
  createdForm,
  createdSheet,
  sheetRows,
  isBusy,
  workspaceError,
  workspaceStatus,
  onRequestCreateFormAndSheet,
  onRequestConnectExistingSheet,
  onRequestSyncResponses,
  onRefreshSheetRows,
}: GoogleFormSheetPanelProps) {
  const [existingSheetInput, setExistingSheetInput] = useState('');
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
            <FileSpreadsheet className="w-4 h-4 text-[#5BC4D9]" aria-hidden="true" />
            <span>Google Form &amp; Sheet Sync</span>
          </div>
          <p className="mt-1 text-xs text-[#CFD5DC] leading-relaxed">
            Connect Google Forms and Google Sheets to publish a live Google Form and
            automatically record visitor submissions in a spreadsheet.
          </p>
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
            Required to create or sync with your Google Form &amp; Sheet
          </span>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Action bar to create or connect */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onRequestCreateFormAndSheet}
              disabled={isBusy}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {createdForm && createdSheet
                ? 'Create New Form & Sheet'
                : 'Create Google Form & Sheet'}
            </button>

            {createdForm && createdSheet && (
              <button
                type="button"
                onClick={onRequestSyncResponses}
                disabled={isBusy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#00768E] rounded-md hover:bg-[#006175] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sync Form Responses</span>
              </button>
            )}
          </div>

          {/* Connect existing Google Sheet */}
          {!createdSheet && (
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={existingSheetInput}
                onChange={(e) => setExistingSheetInput(e.target.value)}
                placeholder="Or paste existing Google Sheet URL or ID"
                className="flex-1 px-3 py-2 text-xs rounded-md bg-[#182026] border border-white/15 text-white placeholder:text-[#8492A0] focus:outline-2 focus:outline-[#5BC4D9]"
              />
              <button
                type="button"
                onClick={() => onRequestConnectExistingSheet(existingSheetInput)}
                disabled={isBusy || !existingSheetInput.trim()}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 disabled:opacity-50 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Connect Sheet
              </button>
            </div>
          )}

          {/* Connected Resources Summary */}
          {(createdForm || createdSheet) && (
            <div className="rounded-lg bg-[#182026] border border-white/10 p-3.5 space-y-2.5 text-xs">
              {createdForm && (
                <div className="flex flex-wrap items-center justify-between gap-2">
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
                  </div>
                </div>
              )}

              {createdSheet && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <span className="text-[#CFD5DC]">
                    Google Sheet ({createdSheet.sheetTitle})
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={onRefreshSheetRows}
                      disabled={isBusy}
                      className="inline-flex items-center gap-1 text-[#CFD5DC] hover:text-white cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" aria-hidden="true" />
                      <span className="font-mono tabular-nums">
                        {sheetRows.length} rows
                      </span>
                    </button>
                    <a
                      href={createdSheet.spreadsheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#5BC4D9] hover:underline"
                    >
                      <span>Open Sheet</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

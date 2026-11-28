import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export interface WorkspaceConfirmRequest {
  title: string;
  description: string;
  details: string[];
  confirmLabel: string;
  onConfirm: () => Promise<void> | void;
}

interface WorkspaceConfirmModalProps {
  request: WorkspaceConfirmRequest | null;
  isProcessing: boolean;
  onCancel: () => void;
}

export function WorkspaceConfirmModal({
  request,
  isProcessing,
  onCancel,
}: WorkspaceConfirmModalProps) {
  if (!request) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="workspace-confirm-title"
    >
      <div className="w-full max-w-md rounded-xl bg-white text-[#1C2127] border border-[#E4E2DA] shadow-xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#E86A17]/12 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#C85008]" aria-hidden="true" />
            </div>
            <h3
              id="workspace-confirm-title"
              className="font-display text-lg font-bold text-[#1C2127]"
            >
              {request.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isProcessing}
            className="p-1.5 rounded-md text-[#5A626A] hover:text-[#1C2127] hover:bg-[#F3F2EE] transition-colors cursor-pointer"
            aria-label="Close confirmation dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-sm text-[#4A525B] leading-relaxed">
          {request.description}
        </p>

        {request.details.length > 0 && (
          <ul className="mt-4 rounded-lg bg-[#F3F2EE] border border-[#E4E2DA] p-3.5 space-y-1.5 text-xs text-[#1C2127]">
            {request.details.map((detail) => (
              <li key={detail} className="leading-snug">
                · {detail}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isProcessing}
            className="px-4 py-2.5 text-sm font-semibold text-[#1C2127] bg-[#F3F2EE] rounded-md hover:bg-[#E7E5DD] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={request.onConfirm}
            disabled={isProcessing}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isProcessing ? 'Applying...' : request.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

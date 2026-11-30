import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#1C2127] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E4E2DA] rounded-xl p-8 space-y-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-[#B91C1C] shrink-0" aria-hidden="true" />
              <h1 className="font-display text-xl font-bold">
                Unable to Complete Request
              </h1>
            </div>
            <p className="text-sm text-[#4A525B] leading-relaxed">
              Something went wrong while communicating with the database. Please try
              reloading the page.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

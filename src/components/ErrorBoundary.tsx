import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-6">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 text-center">
            <h1 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-3">
              Kutilmagan xatolik yuz berdi
            </h1>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              Sahifani qayta yuklab koʻring. Muammo davom etsa, bosh sahifaga qayting.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#0B1F3A] text-white text-sm font-medium rounded-lg hover:bg-[#132D52] transition-colors cursor-pointer"
            >
              Sahifani yangilash
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

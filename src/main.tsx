import { Component, StrictMode, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import './index.css';
import App from './App.tsx';
import { initVersionCheck } from './utils/versionCheck';

interface ErrorBoundaryState {
  error: Error | null;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-[#120D0B] px-6 text-center text-[#FAF3EC]">
          <div className="max-w-md rounded-2xl border border-[#E28F6E]/30 bg-[#19120F] p-7">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase">
              500 · Application Error
            </p>
            <h1 className="mt-3 font-serif text-2xl text-white">
              Something went wrong loading this page.
            </h1>
            <p className="mt-2 rounded-lg bg-black/50 p-3 font-mono text-xs text-amber-300">
              {this.state.error.name}: {this.state.error.message}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="cursor-pointer rounded-full bg-[#E28F6E] px-6 py-2.5 text-xs font-bold tracking-[0.12em] text-[#120D0B] uppercase"
              >
                Reload Page
              </button>
              <a
                href="tel:+919492549639"
                className="rounded-full border border-white/25 px-6 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase"
              >
                Call +91 94925 49639
              </a>
            </div>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

initVersionCheck();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
    <Analytics />
  </StrictMode>
);

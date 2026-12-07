import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    gm_authFailure?: () => void;
  }
}

window.gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origConsoleError = console.error.bind(console);
console.error = (...args: unknown[]) => {
  if (args.some((a) => typeof a === 'string' && /OverQuotaMapError|QuotaExceededError/i.test(a))) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
  origConsoleError(...args);
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FBF8F3] text-[#1C1613] p-6">
          <div className="max-w-md w-full rounded-2xl border border-amber-300 bg-white p-6 text-center shadow-md space-y-4">
            <h1 className="text-lg font-bold text-[#9A3412]">
              ನಿತ್ಯ ಪಠಣ — ಪುಟವನ್ನು ಮರುಲೋಡ್ ಮಾಡಿ (Reload Page)
            </h1>
            <p className="text-xs text-stone-600 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-[#9A3412] text-white text-xs font-semibold cursor-pointer"
            >
              ಮರುಲೋಡ್ ಮಾಡಿ / Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);


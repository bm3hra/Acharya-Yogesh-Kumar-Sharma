import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Fallback to pinned satellite snapshot if Maps JS auth or quota errors occur
(window as unknown as {gm_authFailure?: () => void}).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-map-fallback'));
};

const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-map-fallback'));
  }
};

// Prevent uncaught errors injected by third-party browser extensions from disrupting the page
window.addEventListener(
  'error',
  (event) => {
    if (
      typeof event.filename === 'string' &&
      (event.filename.startsWith('chrome-extension://') ||
        event.filename.startsWith('moz-extension://'))
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true,
);

createRoot(document.getElementById('root')!).render(<App />);

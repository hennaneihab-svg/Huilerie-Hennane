import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@/index.css';
import App from '@/App';
import { GlassErrorBoundary } from '@/components/GlassErrorBoundary';

const rootElement = document.getElementById('root')!;

const appTree = (
  <StrictMode>
    <GlassErrorBoundary
      fallback={
        <div className="min-h-screen bg-linen p-8 text-center font-sans text-ink">
          <h1 className="font-display text-2xl font-semibold">Huilerie Hennane</h1>
          <p className="mt-3 text-ink-muted">
            Sabra, Wilaya de Tlemcen · Tél. : <a href="tel:043531732">043 53 17 32</a>
          </p>
        </div>
      }
    >
      <App />
    </GlassErrorBoundary>
  </StrictMode>
);

// Hydrate pre-rendered SSG HTML in production; mount fresh in Vite dev server
const hasPrerenderedContent =
  rootElement.firstElementChild !== null &&
  rootElement.innerHTML.trim() !== '<!--app-html-->';

if (hasPrerenderedContent) {
  hydrateRoot(rootElement, appTree);
} else {
  createRoot(rootElement).render(appTree);
}

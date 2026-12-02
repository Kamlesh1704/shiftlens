import { SiteHeader } from './components/domain/site-header/index.ts';
import { Router } from './router/index.ts';

export function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Router />
      </main>
    </>
  );
}

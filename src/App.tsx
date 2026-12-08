import { useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import { useI18n } from './i18n';
import { pageTitle, ui } from './content/site';

export default function App() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = t(pageTitle);
  }, [t]);

  // One-page site: any old address (e.g. /products from earlier versions) shows the page at its root URL.
  useEffect(() => {
    if (window.location.pathname !== '/') window.history.replaceState(null, '', '/' + window.location.hash);
  }, []);

  return (
    <>
      <a href="#main" className="skip">
        {t(ui.skip)}
      </a>
      <span id="top" />
      <Header />
      <main id="main">
        <Home />
      </main>
      <Footer />
    </>
  );
}

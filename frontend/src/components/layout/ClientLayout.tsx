import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

/** Gabarit de l'interface cliente : header collant, contenu, footer. */
export function ClientLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-ivoire">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

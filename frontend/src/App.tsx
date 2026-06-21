import { Routes, Route } from 'react-router-dom';
import { ClientLayout } from './components/layout/ClientLayout';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { HomePage } from './pages/client/HomePage';
import { CataloguePage } from './pages/client/CataloguePage';
import { ReservationPage } from './pages/client/ReservationPage';
import { FaqPage } from './pages/client/FaqPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Interface cliente — publique */}
        <Route element={<ClientLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route path="/reservation" element={<ReservationPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}

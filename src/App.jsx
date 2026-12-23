import { Route, Routes } from 'react-router-dom';

import Layout from '@/components/layout/Layout';
import { ToastProvider } from '@/components/ui/Toast';
import AboutPage from '@/pages/About/AboutPage';
import CertificationsPage from '@/pages/Certifications/CertificationsPage';
import ContactPage from '@/pages/Contact/ContactPage';
import HomePage from '@/pages/Home/HomePage';
import MarketsPage from '@/pages/Markets/MarketsPage';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';
import ProductsPage from '@/pages/Products/ProductsPage';
import QualityPage from '@/pages/Quality/QualityPage';

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="quality" element={<QualityPage />} />
          <Route path="certifications" element={<CertificationsPage />} />
          <Route path="markets" element={<MarketsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ToastProvider>
  );
}

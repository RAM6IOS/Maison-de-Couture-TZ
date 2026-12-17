/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProcessPage } from './pages/ProcessPage';
import { QuotePage } from './pages/QuotePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function PageContent() {
  const { currentPage } = useApp();

  switch (currentPage) {
    case 'services':
      return <ServicesPage />;
    case 'realisations':
      return <PortfolioPage />;
    case 'processus':
      return <ProcessPage />;
    case 'devis':
      return <QuotePage />;
    case 'a-propos':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'home':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
        <Header />
        <main className="flex-1">
          <PageContent />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}

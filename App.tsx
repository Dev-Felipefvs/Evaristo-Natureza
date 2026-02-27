
import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Help from './components/Help';
import Shop from './components/Shop';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import DonationPolicy from './components/DonationPolicy';
import TermsOfUse from './components/TermsOfUse';
import CookiePolicy from './components/CookiePolicy';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [isHeaderTransparent, setIsHeaderTransparent] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <Home onNavigate={setCurrentPage} setHeaderTransparent={setIsHeaderTransparent} />;
      case Page.ABOUT:
        return <About onNavigate={setCurrentPage} />;
      case Page.PROJECTS:
        return <Projects onNavigate={setCurrentPage} />;
      case Page.HELP:
        return <Help onNavigate={setCurrentPage} />;
      case Page.SHOP:
        return <Shop />;
      case Page.CONTACT:
        return <Contact onNavigate={setCurrentPage} />;
      case Page.PRIVACY:
        return <PrivacyPolicy />;
      case Page.DONATION_POLICY:
        return <DonationPolicy />;
      case Page.TERMS:
        return <TermsOfUse />;
      case Page.COOKIE_POLICY:
        return <CookiePolicy />;
      default:
        return <Home onNavigate={setCurrentPage} setHeaderTransparent={setIsHeaderTransparent} />;
    }
  };

  return (
    <Layout currentPage={currentPage} setCurrentPage={setCurrentPage} isHeaderTransparent={isHeaderTransparent}>
      {renderPage()}
    </Layout>
  );
};

export default App;

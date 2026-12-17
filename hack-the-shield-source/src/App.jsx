import React, { useState, useEffect } from 'react';
import { ProgressProvider } from './context/ProgressContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import FirewallKnowledgePage from './pages/FirewallKnowledgePage';
import SecurityChallengePage from './pages/SecurityChallengePage';
import WinboxLabPage from './pages/WinboxLabPage';
import DashboardPage from './pages/DashboardPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'materi':
        return <FirewallKnowledgePage onNavigate={setCurrentPage} />;
      case 'challenge':
        return <SecurityChallengePage onNavigate={setCurrentPage} />;
      case 'lab':
        return <WinboxLabPage onNavigate={setCurrentPage} />;
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage onNavigate={setCurrentPage} />;
      case 'home':
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <ProgressProvider>
      <div className="flex min-h-screen flex-col bg-[#050a14] text-slate-100">
        <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="flex-1">{renderPage()}</main>
        <Footer onNavigate={setCurrentPage} />
      </div>
    </ProgressProvider>
  );
}

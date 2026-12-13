import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AounAssistant } from '../common/AounAssistant';
import { ToastContainer } from '../common/ToastContainer';
import { Navbar } from '../navigation/Navbar';
import { TopBar } from '../navigation/TopBar';
import { Footer } from './Footer';

export const MainLayout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFD] text-[#172B4D]">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
      <AounAssistant />
    </div>
  );
};

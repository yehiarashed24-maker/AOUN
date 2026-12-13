import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { useAoun } from '../../hooks/useAoun';
import { BrandLogo } from '../common/BrandLogo';
import { Button } from '../common/Button';

export const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const { currentUser, isAuthenticated, signOut } = useAoun();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.foodRescue'), to: '/food-rescue' },
    { label: t('nav.iftar'), to: '/iftar' },
    { label: t('nav.impact'), to: '/impact' },
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.contact'), to: '/contact' },
  ];

  const isPathActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5EEF6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" onClick={() => setMobileOpen(false)} aria-label="AOUN Home">
            <BrandLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = isPathActive(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    active
                      ? 'text-[#1769AA] bg-[#F2F8FD]'
                      : 'text-[#425466] hover:text-[#102A43]'
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated && currentUser ? (
              <Link to="/dashboard">
                <Button variant="primary" size="sm">
                  {t('nav.dashboard')}
                </Button>
              </Link>
            ) : (
              <>
                <Link
                  to="/auth/sign-in"
                  className="px-2.5 py-2 text-sm font-medium text-[#425466] hover:text-[#102A43] transition-colors"
                >
                  {t('nav.signIn')}
                </Link>
                <Link to="/auth/register">
                  <Button variant="primary" size="sm">
                    {t('nav.join')}
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#DCE7F2] p-2 text-[#102A43] hover:bg-[#F7FAFD]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5EEF6] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-4 space-y-1">
            {navItems.map((item) => {
              const active = isPathActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    active ? 'bg-[#EAF4FC] text-[#1769AA]' : 'text-[#172B4D] hover:bg-[#F7FAFD]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 mt-3 border-t border-[#EAF4FC] flex gap-2">
              {isAuthenticated && currentUser ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="flex-1">
                    <Button variant="primary" size="sm" className="w-full">
                      {t('nav.dashboard')}
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label={t('nav.signOut')}
                    onClick={() => {
                      signOut();
                      setMobileOpen(false);
                    }}
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.6} />
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/auth/sign-in" onClick={() => setMobileOpen(false)} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      {t('nav.signIn')}
                    </Button>
                  </Link>
                  <Link to="/auth/register" onClick={() => setMobileOpen(false)} className="flex-1">
                    <Button variant="primary" size="sm" className="w-full">
                      {t('nav.join')}
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

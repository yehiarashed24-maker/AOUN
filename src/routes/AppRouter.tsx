import React from 'react';
import { useTranslation } from 'react-i18next';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { MainLayout } from '../components/layout/MainLayout';
import { AboutPage } from '../pages/About/AboutPage';
import { ForgotPasswordPage } from '../pages/Auth/ForgotPasswordPage';
import { RegisterPage } from '../pages/Auth/RegisterPage';
import { SignInPage } from '../pages/Auth/SignInPage';
import { ContactPage } from '../pages/Contact/ContactPage';
import { DashboardPage } from '../pages/Dashboard/DashboardPage';
import { CreateDonationPage } from '../pages/Donations/CreateDonationPage';
import { DonationDetailsPage } from '../pages/Donations/DonationDetailsPage';
import { DonationsListPage } from '../pages/Donations/DonationsListPage';
import { FoodRescueLandingPage } from '../pages/FoodRescue/FoodRescueLandingPage';
import { GatheringDetailsPage } from '../pages/Gatherings/GatheringDetailsPage';
import { GatheringsListPage } from '../pages/Gatherings/GatheringsListPage';
import { HostIftarPage } from '../pages/Gatherings/HostIftarPage';
import { ParticipationRequestsPage } from '../pages/Gatherings/ParticipationRequestsPage';
import { HomePage } from '../pages/Home/HomePage';
import { IftarLandingPage } from '../pages/Iftar/IftarLandingPage';
import { ImpactPage } from '../pages/Impact/ImpactPage';

const NotFoundPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language?.startsWith('ar');
  return (
    <div className="bg-[#F7FAFD] min-h-[65vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md text-center space-y-4">
        <p className="text-xs font-medium text-[#1769AA] tabular-nums">404</p>
        <h1 className="text-3xl text-[#102A43]">
          {isAr ? 'الصفحة غير موجودة' : 'Page not found'}
        </h1>
        <p className="text-sm text-[#5B6E84]">
          {isAr
            ? 'يمكنك العودة إلى الصفحة الرئيسية أو استكشاف مبادرة إنقاذ الطعام أو لا تفطر وحدك.'
            : 'Return to the homepage or open Food Rescue or Don\'t Iftar Alone.'}
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link to="/">
            <Button variant="primary">{t('nav.home')}</Button>
          </Link>
          <Link to="/food-rescue">
            <Button variant="outline">{t('nav.foodRescue')}</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Initiative 1: Food Rescue */}
          <Route path="/food-rescue" element={<FoodRescueLandingPage />} />
          <Route path="/food-rescue/donations" element={<DonationsListPage />} />
          <Route path="/food-rescue/donations/:id" element={<DonationDetailsPage />} />
          <Route path="/food-rescue/create" element={<CreateDonationPage />} />

          {/* Initiative 2: Don't Iftar Alone */}
          <Route path="/iftar" element={<IftarLandingPage />} />
          <Route path="/iftar/gatherings" element={<GatheringsListPage />} />
          <Route path="/iftar/gatherings/:id" element={<GatheringDetailsPage />} />
          <Route path="/iftar/host" element={<HostIftarPage />} />
          <Route path="/iftar/requests" element={<ParticipationRequestsPage />} />

          {/* Auth & Dashboard */}
          <Route path="/auth/sign-in" element={<SignInPage />} />
          <Route path="/auth/register" element={<RegisterPage />} />
          <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

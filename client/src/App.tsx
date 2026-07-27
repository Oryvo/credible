import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

const HomePage = lazy(() => import('./pages/HomePage'));
const HomeLoansPage = lazy(() => import('./pages/HomeLoansPage'));
const InsurancePage = lazy(() => import('./pages/InsurancePage'));
const BusinessFinancePage = lazy(() => import('./pages/BusinessFinancePage'));
const FirstHomeBuyersPage = lazy(() => import('./pages/FirstHomeBuyersPage'));
const PropertyInvestorsPage = lazy(() => import('./pages/PropertyInvestorsPage'));
const SelfEmployedBorrowersPage = lazy(() => import('./pages/SelfEmployedBorrowersPage'));
const RefinancingPage = lazy(() => import('./pages/RefinancingPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function App() {
  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <Navbar />
      <main>
        <Suspense fallback={<div className="px-6 py-20 text-center text-slate-300">Loading page…</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home-loans" element={<HomeLoansPage />} />
            <Route path="/insurance" element={<InsurancePage />} />
            <Route path="/business-finance" element={<BusinessFinancePage />} />
            <Route path="/first-home-buyers" element={<FirstHomeBuyersPage />} />
            <Route path="/property-investors" element={<PropertyInvestorsPage />} />
            <Route path="/self-employed-borrowers" element={<SelfEmployedBorrowersPage />} />
            <Route path="/refinancing" element={<RefinancingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;

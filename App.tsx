import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { HelmetProvider } from "react-helmet-async";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Core entry route loaded eagerly for immediate first paint
import Home from './pages/Home';

// Secondary routes code-split and loaded asynchronously on demand for optimal Vercel performance
const About = lazy(() => import('./pages/About'));
const Expertise = lazy(() => import('./pages/Services')); // Renamed import for clarity
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const Contact = lazy(() => import('./pages/Contact'));
const Booking = lazy(() => import('./pages/Booking'));
const Verticals = lazy(() => import('./pages/Verticals'));
const Methodology = lazy(() => import('./pages/Methodology'));
const Careers = lazy(() => import('./pages/Careers'));
const AdminPortal = lazy(() => import('./pages/AdminPortal'));
const Privacy = lazy(() => import('./pages/Privacy'));
const ComplianceMatrix = lazy(() => import('./pages/ComplianceMatrix'));
const ComplianceGrader = lazy(() => import('./pages/ComplianceGrader'));
const BrandShowcase = lazy(() => import('./pages/BrandShowcase'));
const SolutionDetail = lazy(() => import('./pages/SolutionDetail'));
const LocationDetail = lazy(() => import('./pages/LocationDetail'));
const ClientPortal = lazy(() => import('./pages/ClientPortal'));
const ClientPortalDemo = lazy(() => import('./pages/ClientPortalDemo'));
const Insights = lazy(() => import('./pages/Insights'));
const InsightDetail = lazy(() => import('./pages/InsightDetail'));
const RiskCalculator = lazy(() => import('./pages/RiskCalculator'));
const ComplianceSEO = lazy(() => import('./pages/ComplianceSEO'));
const NotFound = lazy(() => import('./pages/NotFound'));
import { LanguageProvider } from './context/LanguageContext';
import { NavRoute } from './types';
import { analytics } from './utils/analytics';
import { initGlobalRoutePrefetch } from './utils/routePrefetch';
import LiveChat from './components/LiveChat';
import SmallBizAiAuditModal from './components/SmallBizAiAuditModal';
import { Analytics } from './components/Analytics';
import { Toaster } from 'sonner';

// Minimal, brand-aligned loading fallback for async route transitions
const RouteLoadingFallback: React.FC = () => (
  <div className="min-h-[50vh] bg-[#000000] flex flex-col items-center justify-center p-8">
    <div className="relative w-10 h-10">
      <div className="absolute inset-0 rounded-full border-2 border-[#23c694]/20"></div>
      <div className="absolute inset-0 rounded-full border-2 border-[#23c694] border-t-transparent animate-spin"></div>
    </div>
    <span className="mt-4 font-mono text-xs text-[#7c8581] tracking-wider">LOADING MODULE...</span>
  </div>
);

// Scroll to top and track analytics, with smooth hash anchor support
const ScrollToTopAndTrack = () => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user was redirected through static 404 fallback
    try {
      const spaRedirect = sessionStorage.getItem('spa_redirect');
      if (spaRedirect && spaRedirect !== pathname) {
        sessionStorage.removeItem('spa_redirect');
        navigate(spaRedirect, { replace: true });
        return;
      }
    } catch {
      // Storage access disabled or sandboxed
    }

    if (hash) {
      setTimeout(() => {
        try {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo(0, 0);
          }
        } catch {
          window.scrollTo(0, 0);
        }
      }, 50);
    } else {
      window.scrollTo(0, 0);
    }
    analytics.trackPageView(pathname);
  }, [pathname, hash, navigate]);
  return null;
};

const AppLayout = () => {
  const { pathname } = useLocation();
  const isDemo = pathname === NavRoute.CLIENT_DEMO;

  useEffect(() => {
    const cleanup = initGlobalRoutePrefetch();
    return cleanup;
  }, []);

  return (
    <div className="flex flex-col min-h-screen relative">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#23c694] focus:text-[#000000] focus:font-mono focus:font-bold focus:rounded-lg focus:shadow-xl focus:outline-none"
      >
        Skip to main content
      </a>
      {!isDemo && <Navbar />}
      <main id="main-content" tabIndex={-1} className={!isDemo ? "flex-grow pt-20 lg:pt-24 focus:outline-none overflow-x-hidden" : "flex-grow focus:outline-none overflow-x-hidden"}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex-grow flex flex-col"
          >
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                <Route path={NavRoute.HOME} element={<Home />} />
                <Route path="/services" element={<Expertise />} />
                <Route path="/capabilities" element={<Navigate to="/services" replace />} />
                <Route path="/expertise" element={<Navigate to="/services" replace />} />
                <Route path="/case-studies" element={<CaseStudies />} />
                <Route path="/case-studies/:id" element={<CaseStudies />} />
                <Route path="/casestudies" element={<Navigate to="/case-studies" replace />} />
                <Route path="/work" element={<Navigate to="/case-studies" replace />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/schedule" element={<Navigate to="/booking" replace />} />
                <Route path="/audit" element={<Navigate to="/booking" replace />} />
                <Route path="/methodology" element={<Methodology />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/about" element={<About />} />
                <Route path="/firm" element={<Navigate to="/about" replace />} />
                <Route path="/verticals" element={<Verticals />} />
                <Route path="/industries" element={<Navigate to="/verticals" replace />} />
                <Route path="/admin-portal" element={<AdminPortal />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/compliance-matrix" element={<ComplianceMatrix />} />
                <Route path="/compliance-grader" element={<ComplianceGrader />} />
                <Route path="/compliance-readiness-grader" element={<Navigate to="/compliance-grader" replace />} />
                <Route path="/compliance" element={<Navigate to="/compliance-matrix" replace />} />
                <Route path="/matrix" element={<Navigate to="/compliance-matrix" replace />} />
                <Route path="/brand-identity" element={<BrandShowcase />} />
                <Route path="/client-portal-demo" element={<ClientPortalDemo />} />
                <Route path="/client-portal" element={<ClientPortal />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/insights/:id" element={<InsightDetail />} />
                <Route path="/perspectives" element={<Navigate to="/insights" replace />} />
                <Route path="/perspectives/:id" element={<InsightDetail />} />
                <Route path="/solutions/:slug" element={<SolutionDetail />} />
                <Route path="/locations/newfoundland" element={<Navigate to="/locations/newfoundland-labrador" replace />} />
                <Route path="/locations/:slug" element={<LocationDetail />} />
                <Route path="/compliance/:slug" element={<ComplianceSEO />} />
                <Route path="/risk-calculator" element={<RiskCalculator />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      {!isDemo && <Footer />}
      {!isDemo && <LiveChat />}
      {!isDemo && <SmallBizAiAuditModal />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
    <HelmetProvider>
      <LanguageProvider>
        <Router>
          <ScrollToTopAndTrack />
      <Analytics />
          <Toaster theme="dark" position="bottom-right" />
          <AppLayout />
        </Router>
      </LanguageProvider>
    </HelmetProvider>
    </ErrorBoundary>
  );
};

export default App;
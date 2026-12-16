import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { HelmetProvider } from 'react-helmet-async';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { LanguageProvider } from './context/LanguageContext';
import { DiagnosticProvider } from './context/DiagnosticContext';
import { analytics } from './utils/analytics';
import { initGlobalRoutePrefetch } from './utils/routePrefetch';
import LiveChat from './components/LiveChat';
import { Analytics } from './components/Analytics';
import { Toaster } from 'sonner';

// Core 5 Pages loaded directly / code-split cleanly
import Home from './pages/Home';
const Solutions = lazy(() => import('./pages/Solutions'));
const Security = lazy(() => import('./pages/Security'));
const Grader = lazy(() => import('./pages/Grader'));
const AtlanticCanada = lazy(() => import('./pages/AtlanticCanada'));
const Roadmap = lazy(() => import('./pages/Roadmap'));

// Preserved SEO, Legal & Operations Portal Routes
const LocationDetail = lazy(() => import('./pages/LocationDetail'));
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const Insights = lazy(() => import('./pages/Insights'));
const InsightDetail = lazy(() => import('./pages/InsightDetail'));
const ComplianceSEO = lazy(() => import('./pages/ComplianceSEO'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Careers = lazy(() => import('./pages/Careers'));
const ClientPortal = lazy(() => import('./pages/ClientPortal'));
const ClientPortalDemo = lazy(() => import('./pages/ClientPortalDemo'));
const AdminPortal = lazy(() => import('./pages/AdminPortal'));
const NotFound = lazy(() => import('./pages/NotFound'));

const RouteLoadingFallback: React.FC = () => (
  <div className="min-h-[55vh] bg-[#F8F7F4] flex flex-col items-center justify-center p-8">
    <div className="w-7 h-7 border-2 border-[#CBD5E1] border-t-[#0B192C] animate-spin" />
    <span className="mt-4 font-mono-tech text-[11px] text-[#64748B] tracking-[0.14em] uppercase">
      Loading View
    </span>
  </div>
);

const ScrollToTopAndTrack = () => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const spaRedirect = sessionStorage.getItem('spa_redirect');
      if (spaRedirect && spaRedirect !== pathname) {
        sessionStorage.removeItem('spa_redirect');
        navigate(spaRedirect, { replace: true });
        return;
      }
    } catch {
      // Storage blocked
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
  const isDemo = pathname === '/client-portal-demo';

  useEffect(() => {
    const cleanup = initGlobalRoutePrefetch();
    return cleanup;
  }, []);

  return (
    <div className="flex flex-col min-h-screen relative bg-[#F8F7F4] text-[#0B192C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#0B192C] focus:text-[#F8F7F4] focus:font-mono-tech focus:text-xs focus:font-bold focus:outline-none"
      >
        Skip to main content
      </a>

      {!isDemo && <Navbar />}

      <main
        id="main-content"
        tabIndex={-1}
        className={!isDemo ? 'flex-grow pt-[68px] focus:outline-none overflow-x-hidden' : 'flex-grow focus:outline-none overflow-x-hidden'}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex-grow flex flex-col"
          >
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                {/* Core 5 Pages */}
                <Route path="/" element={<Home />} />
                <Route path="/solutions" element={<Solutions />} />
                <Route path="/security" element={<Security />} />
                <Route path="/grader" element={<Grader />} />
                <Route path="/atlantic-canada" element={<AtlanticCanada />} />
                <Route path="/roadmap" element={<Roadmap />} />

                {/* Clean Semantic Aliases & Legacy Preserved Paths */}
                <Route path="/services" element={<Solutions />} />
                <Route path="/verticals" element={<Solutions />} />
                <Route path="/solutions/:slug" element={<Solutions />} />
                <Route path="/capabilities" element={<Navigate to="/solutions" replace />} />
                <Route path="/expertise" element={<Navigate to="/solutions" replace />} />
                <Route path="/industries" element={<Navigate to="/solutions" replace />} />

                <Route path="/compliance-matrix" element={<Security />} />
                <Route path="/methodology" element={<Security />} />
                <Route path="/compliance" element={<Navigate to="/security" replace />} />
                <Route path="/matrix" element={<Navigate to="/security" replace />} />

                <Route path="/compliance-grader" element={<Grader defaultTab="security" />} />
                <Route path="/risk-calculator" element={<Grader defaultTab="roi" />} />
                <Route path="/compliance-readiness-grader" element={<Navigate to="/grader" replace />} />

                <Route path="/about" element={<AtlanticCanada />} />
                <Route path="/firm" element={<Navigate to="/atlantic-canada" replace />} />

                <Route path="/booking" element={<Roadmap />} />
                <Route path="/contact" element={<Roadmap />} />
                <Route path="/schedule" element={<Navigate to="/roadmap" replace />} />
                <Route path="/audit" element={<Navigate to="/roadmap" replace />} />

                {/* Preserved Regional SEO, Case Studies, Insights & Portals */}
                <Route path="/locations/newfoundland" element={<Navigate to="/locations/newfoundland-labrador" replace />} />
                <Route path="/locations/:slug" element={<LocationDetail />} />
                <Route path="/compliance/:slug" element={<ComplianceSEO />} />
                <Route path="/case-studies" element={<CaseStudies />} />
                <Route path="/case-studies/:id" element={<CaseStudies />} />
                <Route path="/casestudies" element={<Navigate to="/case-studies" replace />} />
                <Route path="/work" element={<Navigate to="/case-studies" replace />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/insights/:id" element={<InsightDetail />} />
                <Route path="/perspectives" element={<Navigate to="/insights" replace />} />
                <Route path="/perspectives/:id" element={<InsightDetail />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/client-portal" element={<ClientPortal />} />
                <Route path="/client-portal-demo" element={<ClientPortalDemo />} />
                <Route path="/admin-portal" element={<AdminPortal />} />
                <Route path="/brand-identity" element={<Navigate to="/" replace />} />

                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {!isDemo && <Footer />}
      {!isDemo && <LiveChat />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <LanguageProvider>
          <DiagnosticProvider>
            <Router>
              <ScrollToTopAndTrack />
              <Analytics />
              <Toaster theme="light" position="bottom-right" />
              <AppLayout />
            </Router>
          </DiagnosticProvider>
        </LanguageProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
};

export default App;
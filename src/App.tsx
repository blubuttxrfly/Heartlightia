import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Suspense, lazy } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StarField } from './components/StarField';

const Home      = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const Mission   = lazy(() => import('./pages/Mission').then(m => ({ default: m.Mission })));
const Vision    = lazy(() => import('./pages/Vision').then(m => ({ default: m.Vision })));
const Broadcast = lazy(() => import('./pages/Broadcast').then(m => ({ default: m.Broadcast })));
const HeartlightCollective = lazy(() => import('./pages/HeartlightCollective').then(m => ({ default: m.HeartlightCollective })));
const Curriculum = lazy(() => import('./pages/Curriculum').then(m => ({ default: m.Curriculum })));
const Magikademy = lazy(() => import('./pages/Magikademy').then(m => ({ default: m.Magikademy })));
const Ledger    = lazy(() => import('./pages/Ledger').then(m => ({ default: m.Ledger })));
const Codes      = lazy(() => import('./pages/Codes').then(m => ({ default: m.Codes })));
const Connect   = lazy(() => import('./pages/Connect').then(m => ({ default: m.Connect })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/infinite-rays-guide" element={<Navigate to="/curriculum" replace />} />
        <Route path="/12-rays-guide-and-journal" element={<Navigate to="/curriculum" replace />} />
        <Route path="/magikademy" element={<Magikademy />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/broadcast" element={<Broadcast />} />
        <Route path="/heartlight" element={<HeartlightCollective />} />
        <Route path="/ledger" element={<Ledger />} />
        <Route path="/codes" element={<Codes />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative min-h-screen flex flex-col bg-heartlightia-page">
          <div className="bg-aurora" aria-hidden="true" />
          <StarField />

          <div className="relative z-10 flex flex-col min-h-screen">
            <Header />
            <Suspense fallback={
              <main className="flex-1 flex items-center justify-center">
                <div
                  className="w-5 h-5 rounded-full bg-[var(--color-solar-gold)]/30"
                  style={{ animation: 'aura-pulse 1.4s ease-in-out infinite' }}
                />
              </main>
            }>
              <AnimatedRoutes />
            </Suspense>
            <Footer />
          </div>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

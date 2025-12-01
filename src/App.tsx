import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { usePathfinderState } from './hooks/usePathfinderState';
import { WelcomePage } from './pages/WelcomePage';
import { FactFinderPage } from './pages/FactFinderPage';
import { FactFinder2Page } from './pages/FactFinder2Page';
import { FunnelDiagnosticPage } from './pages/FunnelDiagnosticPage';
import { FunnelHealthPage } from './pages/FunnelHealthPage';
import { ProductRecommendationPage } from './pages/ProductRecommendationPage';
import { LocalSEOPage } from './pages/LocalSEOPage';
import { BusinessCyclePage } from './pages/BusinessCyclePage';
import { ValuePropositionPage } from './pages/ValuePropositionPage';
import { PreClosePage } from './pages/PreClosePage';
import { PricingPage } from './pages/PricingPage';
import { OnboardingFormPage } from './pages/OnboardingFormPage';
export function App() {
  const location = useLocation();
  const {
    data,
    updateData,
    nextPage,
    prevPage
  } = usePathfinderState();
  const handleSubmit = () => {
    console.log('Form submitted:', data);
    alert('Campaign setup complete! We will be in touch shortly.');
  };
  const pageVariants = {
    initial: {
      opacity: 0
    },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };
  return <div className="min-h-screen bg-cream overflow-hidden">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <WelcomePage name={data.name} url={data.url} onNameChange={value => updateData({
            name: value
          })} onUrlChange={value => updateData({
            url: value
          })} onContinue={nextPage} />
              </motion.div>} />

          <Route path="/fact-finder" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <FactFinderPage data={data} onUpdate={updateData} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/business-details" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <FactFinder2Page data={data} onUpdate={updateData} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/funnel-diagnostic" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <FunnelDiagnosticPage data={data} onUpdate={updateData} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/funnel-health" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <FunnelHealthPage data={data} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/recommendation" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <ProductRecommendationPage data={data} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/local-seo" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <LocalSEOPage data={data} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/business-cycle" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <BusinessCyclePage data={data} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/value-proposition" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <ValuePropositionPage data={data} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/about" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <PreClosePage data={data} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/pricing" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <PricingPage data={data} onContinue={nextPage} onBack={prevPage} />
              </motion.div>} />

          <Route path="/onboarding" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <OnboardingFormPage data={data} onUpdate={updateData} onSubmit={handleSubmit} onBack={prevPage} />
              </motion.div>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </div>;
}
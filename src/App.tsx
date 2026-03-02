import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

// Components
import Navbar from "./components/Navbar";
import CherryBlossomsEffect from "./components/CherryBlossomsEffect";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";
import AIBot from "./components/AIBot";

// Context
import { AuthModalProvider, useAuthModal } from "./contexts/AuthModalContext";

// Lazy-loaded Pages
const HomePage = lazy(() => import("./pages/Index"));
const LearnPage = lazy(() => import("./pages/Learn"));
const TravelPage = lazy(() => import("./pages/Travel"));
const PlacesPage = lazy(() => import("./pages/Places"));
const AreasPage = lazy(() => import("./pages/Areas"));
const ContactPage = lazy(() => import("./pages/Contact"));
const CuisinePage = lazy(() => import("./pages/Cuisine"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Chatbot = lazy(() => import("./pages/Chatbot"));

// Lazy-loaded Components
const IndiansInJapan = lazy(() => import("./components/IndiansInJapan"));
const NatsukoSensei = lazy(() => import("./components/NatsukoSensei"));
const YouTuberDetails = lazy(() => import("./components/YouTuberDetails"));
const FoodDetails = lazy(() => import("./components/FoodDetails"));
const Language = lazy(() => import("./components/Language"));

// Query Client Initialization
const queryClient = new QueryClient();

// Animated Routes Component
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Main Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/travel" element={<TravelPage />} />
        <Route path="/places" element={<PlacesPage />} />
        <Route path="/areas" element={<AreasPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cuisine" element={<CuisinePage />} />

        {/* New Routes */}
        <Route path="/indians-in-japan" element={<IndiansInJapan />} />
        <Route path="/learn/sensei" element={<NatsukoSensei />} />
        <Route path="/youtubers/:slug" element={<YouTuberDetails />} />
        <Route path="/food/:id" element={<FoodDetails />} />
        <Route path="/learn/language-course" element={<Language />} />

        {/* Catch-all Route (must remain last) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

const AppContent = () => {
  const { isAuthModalOpen, authMode, closeModal } = useAuthModal();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Cherry Blossoms Effect */}
      <CherryBlossomsEffect />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow">
        <Suspense fallback={<div />}>
          <AnimatedRoutes />
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />

      {/* Chatbot */}
      <Chatbot />
      {/* <AIBot /> */}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={closeModal}
        initialMode={authMode}
      />
    </div>
  );
};

// App Component
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthModalProvider>
          {/* Toast Notifications */}
          <Toaster />
          <Sonner />

          {/* Router Setup */}
          <BrowserRouter
            future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
          >
            <AppContent />
          </BrowserRouter>
        </AuthModalProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

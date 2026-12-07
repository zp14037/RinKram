import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { Header } from "@/components/layout/Header";
import { Footer, StickyCta } from "@/components/layout/Footer";
import { WaitlistProvider } from "@/components/ui/Waitlist";
import { ConciergeProvider } from "@/components/ui/ConciergeModal";
import { CurrencyLoader } from "@/components/ui/CurrencyLoader";
import MasterFitBot from "@/components/assistant/MasterFitBot";
import { useOverlayOpen, useReducedMotion } from "@/store";
import Home from "@/pages/Home";
import Directory from "@/pages/Directory";

const P = (f, n) => lazy(() => f().then((m) => ({ default: m[n] })));
const Lender = P(() => import("@/pages/Lender"), "LenderProfile");
const Products = P(() => import("@/pages/Products"), "Products");
const ProductDetail = P(() => import("@/pages/Products"), "ProductDetail");
const LoansType = P(() => import("@/pages/Products"), "LoansType");
const Instruments = P(() => import("@/pages/Instruments"), "Instruments");
const InstrumentDetail = P(() => import("@/pages/Instruments"), "InstrumentDetail");
const ECBPage = P(() => import("@/pages/EcbFdi"), "ECBPage");
const FDIPage = P(() => import("@/pages/EcbFdi"), "FDIPage");
const CompanyFormation = P(() => import("@/pages/CompanyFormation"), "CompanyFormation");
const BlogList = P(() => import("@/pages/Blog"), "BlogList");
const BlogDetail = P(() => import("@/pages/Blog"), "BlogDetail");
const Calculators = P(() => import("@/pages/Calculators"), "Calculators");
const Pricing = P(() => import("@/pages/Pricing"), "Pricing");
const ExpertsMarketplace = P(() => import("@/pages/ExpertsMarketplace"), "ExpertsMarketplace");
const MessagesWorkspace = P(() => import("@/pages/MessagesWorkspace"), "MessagesWorkspace");
const VehicleLeasing = P(() => import("@/pages/VehicleLeasing"), "VehicleLeasing");
const Investors = P(() => import("@/pages/Info"), "Investors");
const PrivateLenders = P(() => import("@/pages/Info"), "PrivateLenders");
const Brokers = P(() => import("@/pages/Info"), "Brokers");
const RinDexPage = P(() => import("@/pages/Info"), "RinDexPage");
const HowItWorks = P(() => import("@/pages/Info"), "HowItWorks");
const Trust = P(() => import("@/pages/Info"), "Trust");
const Contact = P(() => import("@/pages/Info"), "Contact");
const LegalDisclaimer = P(() => import("@/pages/Info"), "LegalDisclaimer");
const NotFound = P(() => import("@/pages/Info"), "NotFound");
const DemoHub = P(() => import("@/pages/demo/Hub"), "DemoHub");
const PersonalisedRank = P(() => import("@/pages/demo/PersonalisedRank"), "PersonalisedRank");
const Apply = P(() => import("@/pages/demo/Apply"), "Apply");
const MaskedContact = P(() => import("@/pages/demo/MaskedContact"), "MaskedContact");
const Copilot = P(() => import("@/pages/demo/Copilot"), "Copilot");
const DashBorrower = P(() => import("@/pages/demo/Dashboards"), "DashBorrower");
const DashDsa = P(() => import("@/pages/demo/Dashboards"), "DashDsa");
const LenderPortal = P(() => import("@/pages/demo/Dashboards"), "LenderPortal");
const RinDexDemo = P(() => import("@/pages/demo/RinDexDemo"), "RinDexDemo");

let lenisRef = null;
function Smooth() {
  const rm = useReducedMotion();
  const open = useOverlayOpen();
  const { pathname, hash } = useLocation();
  const ref = useRef(null);
  useEffect(() => {
    if (rm) return;
    const l = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, autoRaf: true });
    ref.current = l; lenisRef = l;
    return () => { l.destroy(); lenisRef = null; };
  }, [rm]);
  useEffect(() => { open ? ref.current?.stop() : ref.current?.start(); }, [open]);
  useEffect(() => {
    if (hash) { setTimeout(() => { const el = document.getElementById(hash.slice(1)); if (el) lenisRef ? lenisRef.scrollTo(el, { offset: -90 }) : el.scrollIntoView(); }, 350); return; }
    lenisRef ? lenisRef.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function RoutePreloader() {
  const { pathname } = useLocation();
  const [active, setActive] = useState(true);
  useEffect(() => {
    setActive(true);
    const t = setTimeout(() => setActive(false), 320);
    return () => clearTimeout(t);
  }, [pathname]);
  return <CurrencyLoader active={active} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <WaitlistProvider>
        <ConciergeProvider>
          <Smooth />
          <RoutePreloader />
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-deep" data-testid="skip-link">Skip to content</a>
          <Header />
          <Suspense fallback={<CurrencyLoader active />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/directory" element={<Directory />} />
              <Route path="/directory/:slug" element={<Lender />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetail />} />
              <Route path="/loans/:type" element={<LoansType />} />
              <Route path="/ecb" element={<ECBPage />} />
              <Route path="/fdi" element={<FDIPage />} />
              <Route path="/company-formation" element={<CompanyFormation />} />
              <Route path="/blog" element={<BlogList />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="/calculators" element={<Calculators />} />
              <Route path="/private-investors" element={<Investors />} />
              <Route path="/private-lenders" element={<PrivateLenders />} />
              <Route path="/brokers" element={<Brokers />} />
              <Route path="/rindex" element={<RinDexPage />} />
              <Route path="/instruments" element={<Instruments />} />
              <Route path="/instruments/:slug" element={<InstrumentDetail />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/experts" element={<ExpertsMarketplace />} />
              <Route path="/messages" element={<MessagesWorkspace />} />
              <Route path="/vehicle-leasing" element={<VehicleLeasing />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/trust" element={<Trust />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/legal/disclaimer" element={<LegalDisclaimer />} />
              <Route path="/demo" element={<DemoHub />} />
              <Route path="/demo/personalised-rank" element={<PersonalisedRank />} />
              <Route path="/demo/apply" element={<Apply />} />
              <Route path="/demo/masked-contact" element={<MaskedContact />} />
              <Route path="/demo/copilot" element={<Copilot />} />
              <Route path="/demo/dashboard/borrower" element={<DashBorrower />} />
              <Route path="/demo/dashboard/dsa" element={<DashDsa />} />
              <Route path="/demo/rindex" element={<RinDexDemo />} />
              <Route path="/demo/lender-portal" element={<LenderPortal />} />
              <Route path="/resdex" element={<Navigate to="/rindex" replace />} />
              <Route path="/demo/resdex" element={<Navigate to="/demo/rindex" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
          <StickyCta />
          <MasterFitBot />
          <Toaster position="bottom-center" theme="light" toastOptions={{ style: { background: "rgb(var(--bg-panel))", color: "rgb(var(--text-primary))", border: "1px solid rgba(15,23,42,0.12)" } }} />
        </ConciergeProvider>
      </WaitlistProvider>
    </BrowserRouter>
  );
}

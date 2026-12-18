import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollManager } from "@/components/ScrollManager";
import { SiteAtmosphere } from "@/components/SiteAtmosphere";
import AboutPage from "@/pages/AboutPage";
import CareerSupportPage from "@/pages/CareerSupportPage";
import ContactPage from "@/pages/ContactPage";
import HomePage from "@/pages/HomePage";
import IndustriesPage from "@/pages/IndustriesPage";
import InternationalPage from "@/pages/InternationalPage";
import ItStaffingPage from "@/pages/ItStaffingPage";
import LegalCompliancePage from "@/pages/LegalCompliancePage";
import LegalNoticePage from "@/pages/LegalNoticePage";
import NonItStaffingPage from "@/pages/NonItStaffingPage";
import NotFoundPage from "@/pages/NotFoundPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import RegionPage from "@/pages/RegionPage";
import ServicesPage from "@/pages/ServicesPage";
import SuccessStoriesPage from "@/pages/SuccessStoriesPage";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="site-shell relative flex min-h-screen flex-col text-ink">
        <SiteAtmosphere />
        <Header />
        <main className="relative z-10 flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/industries" element={<IndustriesPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/it-staffing" element={<ItStaffingPage />} />
            <Route path="/services/non-it-staffing" element={<NonItStaffingPage />} />
            <Route path="/services/international" element={<InternationalPage />} />
            <Route path="/services/international/:region" element={<RegionPage />} />
            <Route path="/services/legal-compliance" element={<LegalCompliancePage />} />
            <Route path="/career-support" element={<CareerSupportPage />} />
            <Route path="/success-stories" element={<SuccessStoriesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/legal-notice" element={<LegalNoticePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

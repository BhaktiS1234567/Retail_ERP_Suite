// src/pages/Home.jsx
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ImagePreview from "../components/ImagePreview";
import TrustedBy from "../components/TrustedBy";
import Modules from "../components/Modules";
import Benefits from "../components/Benefits";
import Analytics from "../components/Analytics";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import AuthModal from "../components/AuthModal"; // ✅ Add this

export default function Home() {
  return (
    <>
      <Navbar />
      <AuthModal /> {/* ✅ required so the modal can show */}
      <Hero />
      <ImagePreview />
      <TrustedBy />
      <Modules />
      <Benefits />
      <Analytics />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}

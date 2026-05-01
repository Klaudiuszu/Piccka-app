import Lenis from 'lenis';
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CookieBanner from "./components/ui/CookieBanner";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import Contact from "./components/sections/Contact";
import Hero from "./components/sections/Hero";
import Offer from "./components/sections/Offer";
import PhotoGallery from "./components/sections/PhotoGallery";
import Reviews from "./components/sections/Reviews";
import PrivacyPolicy from './pages/PrivacyPolicy';

function HomePage() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PhotoGallery />
        <Offer />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/polityka-prywatnosci" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}

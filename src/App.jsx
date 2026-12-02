import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import { useActiveSection } from "./hooks/useActiveSection";
import { navLinks } from "./data/portfolio";
import LoadingScreen from "./components/LoadingScreen";
import ParticleBackground from "./components/ParticleBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Research from "./components/Research";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Leadership from "./components/Leadership";
import Skills from "./components/Skills";
import Awards from "./components/Awards";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function AppContent() {
  const [loading, setLoading] = useState(true);
  const sectionIds = navLinks.map((link) => link.id);
  const activeSection = useActiveSection(loading ? [] : sectionIds);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen />}
      </AnimatePresence>

      <ParticleBackground />
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <About />
        <Research />
        <Projects />
        <Timeline />
        <Leadership />
        <Skills />
        <Awards />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

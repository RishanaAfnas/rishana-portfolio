import { NAV_LINKS } from './data/portfolio';
import useActiveSection from './hooks/useActiveSection';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './components/Footer';

const SECTION_IDS = NAV_LINKS.map(link => link.id);

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 antialiased selection:bg-teal-400/25 selection:text-teal-200 scroll-smooth">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

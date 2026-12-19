import usePortfolio from './hooks/usePortfolio.js';
import MobileMenu from './components/MobileMenu.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Process from './components/Process.jsx';
import Skills from './components/Skills.jsx';
import Toolkit from './components/Toolkit.jsx';
import Experience from './components/Experience.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const v = usePortfolio();
  return (
    <div
      style={{
        position: 'relative',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#E8EAF0',
        background: '#07080C',
        minHeight: '100vh',
      }}
    >
      <MobileMenu v={v} />
      <Hero v={v} />
      <main
        style={{
          maxWidth: '1840px',
          margin: '0 auto',
          paddingLeft: 'clamp(20px, 3vw, 64px)',
          paddingRight: 'clamp(20px, 3vw, 64px)',
        }}
      >
        <Stats v={v} />
        <Process v={v} />
        <Skills v={v} />
        <Toolkit v={v} />
        <Experience v={v} />
        <Certifications v={v} />
        <Contact v={v} />
      </main>
    </div>
  );
}

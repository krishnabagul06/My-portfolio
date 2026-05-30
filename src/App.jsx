import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceHub from './components/ExperienceHub';
import Hackathons from './components/Hackathons';
import CredentialsHub from './components/CredentialsHub';
import Achievements from './components/Achievements';
import StatsShowcase from './components/StatsShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Set initial theme
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="app">
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ExperienceHub />
        <Hackathons />
        <CredentialsHub />
        <Achievements />
        <StatsShowcase />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

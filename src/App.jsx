import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import ResumePage from './components/ResumePage';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import ProjectModal from './components/ProjectModal';
import CareerRoadmap from './components/Resume';

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-900 dark:bg-zinc-950 dark:text-white transition-colors duration-300">
        <Navbar scrollTo={scrollTo} onChatOpen={() => setIsChatOpen(true)} />

        <Routes>
          <Route path="/" element={
            <main>
              <Hero scrollTo={scrollTo} />
              <About />
              <Skills />
              <CareerRoadmap />
              <ResumePage compact={true} />
              <Projects onProjectClick={setSelectedProject} />
              <Contact />
            </main>
          } />
          <Route path="/resume" element={<ResumePage />} />
        </Routes>

        <Footer />
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <AIChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </Router>
  );
}

export default App;
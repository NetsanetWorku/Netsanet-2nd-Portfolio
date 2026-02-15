import { useState } from 'react'
import './App.css'
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Home } from './components/sections/Home';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Gallery } from './components/sections/Gallery';
import { Contact } from './components/sections/Contact';  
import { MobileMenu } from './components/MobileMenu';
import "./index.css";
import { RevealOnScroll } from './components/RevealOnScroll';
import { Language } from './components/language/Language';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);


  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}{""}
        <div className={`min-h-screen transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"} bg-gray-900 text-gray-100`}>
          
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <RevealOnScroll />
        <Home />
        <About />
        <Experience />
        <Language />
        <Projects />
        <Gallery />
        <Contact />
        </div>
      
    </>
  );
}

export default App


import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RiffAlongSpotlight from "./components/RiffAlongSpotlight";
import YouTubeShowcase from "./components/YouTubeShowcase";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <RiffAlongSpotlight />
        <YouTubeShowcase />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;

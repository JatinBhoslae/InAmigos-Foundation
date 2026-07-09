import React from 'react';
import Loader from './components/Loader/Loader';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import MissionVision from './components/MissionVision/MissionVision';
import Values from './components/Values/Values';
import Impact from './components/Impact/Impact';
import Achievements from './components/Achievements/Achievements';
import Projects from './components/Projects/Projects';
import Campaigns from './components/Campaigns/Campaigns';
import Stats from './components/Stats/Stats';
import Gallery from './components/Gallery/Gallery';
import VolunteerJourney from './components/VolunteerJourney/VolunteerJourney';
import Volunteer from './components/Volunteer/Volunteer';
import Testimonials from './components/Testimonials/Testimonials';
import FAQ from './components/FAQ/FAQ';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import BackToTop from './components/BackToTop/BackToTop';

import './App.css';

export default function App() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main className="mesh-bg">
        <Hero />
        <About />
        <MissionVision />
        <Values />
        <Projects />
        <Achievements />
        <Impact />
        <Campaigns />
        <Stats />
        <Gallery />
        <VolunteerJourney />
        <Volunteer />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

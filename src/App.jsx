import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Loader from './components/Loader/Loader';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';

import './App.css';

// Lazy load below-the-fold components for performance optimization
const About = React.lazy(() => import('./components/About/About'));
const MissionVision = React.lazy(() => import('./components/MissionVision/MissionVision'));
const Values = React.lazy(() => import('./components/Values/Values'));
const Projects = React.lazy(() => import('./components/Projects/Projects'));
const Achievements = React.lazy(() => import('./components/Achievements/Achievements'));
const Impact = React.lazy(() => import('./components/Impact/Impact'));
const Campaigns = React.lazy(() => import('./components/Campaigns/Campaigns'));
const Stats = React.lazy(() => import('./components/Stats/Stats'));
const Gallery = React.lazy(() => import('./components/Gallery/Gallery'));
const VolunteerJourney = React.lazy(() => import('./components/VolunteerJourney/VolunteerJourney'));
const Volunteer = React.lazy(() => import('./components/Volunteer/Volunteer'));
const Testimonials = React.lazy(() => import('./components/Testimonials/Testimonials'));
const FAQ = React.lazy(() => import('./components/FAQ/FAQ'));
const Contact = React.lazy(() => import('./components/Contact/Contact'));
const Footer = React.lazy(() => import('./components/Footer/Footer'));
const BackToTop = React.lazy(() => import('./components/BackToTop/BackToTop'));
const NotFound = React.lazy(() => import('./components/NotFound/NotFound'));

// Home page layout with all sections rendered in order
function HomePage() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main className="mesh-bg">
        <Hero />

        <Suspense fallback={null}>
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
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
        <BackToTop />
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="*"
        element={
          <Suspense fallback={null}>
            <NotFound />
          </Suspense>
        }
      />
    </Routes>
  );
}


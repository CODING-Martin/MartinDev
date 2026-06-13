import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ValueProposition from '../components/ValueProposition';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import { GLSLHills } from '../components/ui/glsl-hills';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>MARTÍN DEV - Desarrollador Web Freelance</title>
        <meta 
          name="description" 
          content="Transforma tu agencia con soluciones web profesionales y de alto nivel. Aumenta tus ventas y optimiza tus procesos." 
        />
        <meta name="keywords" content="desarrollo web, freelance, frontend, animaciones, sitios web" />
        <meta name="author" content="Martín Dev" />
      </Helmet>
      
      <div className="bg-background min-h-screen text-foreground overflow-x-hidden relative">
        {/* Fondo animado interactivo */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-80">
          <GLSLHills width="100%" height="100%" />
        </div>
        
        {/* Contenido principal por encima del fondo */}
        <div className="relative z-10">
          <Header />
          <main>
            <Hero />
            <ValueProposition />
            <Services />
            <Testimonials />
            <FAQ />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </div>
      </div>
    </>
  );
};

export default HomePage;
import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Target, Zap, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlareHover from '../components/GlareHover';
import BackToTop from '../components/BackToTop';
import { fadeInUp, staggerContainer } from '../config/animations';

const AboutPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: <ShieldCheck size={32} className="text-blue-500" />,
      title: "Transparencia Absoluta",
      desc: "Sin jerga técnica innecesaria ni costos ocultos. Comunicación clara y honesta en cada etapa del desarrollo."
    },
    {
      icon: <Heart size={32} className="text-red-500" />,
      title: "Pasión por la Calidad",
      desc: "No entrego nada que no me enorgullezca. Cada línea de código está optimizada para la excelencia."
    },
    {
      icon: <Cpu size={32} className="text-purple-500" />,
      title: "Innovación Constante",
      desc: "Me mantengo al filo de la tecnología para ofrecerte soluciones modernas que tu competencia aún no usa."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Acerca de mí | MARTÍN DEV</title>
        <meta name="description" content="Conoce la historia y los valores detrás de Martín Dev, desarrollador web freelance apasionado por crear negocios digitales rentables." />
      </Helmet>

      <div className="bg-background min-h-screen text-foreground overflow-x-hidden relative flex flex-col">
        <Header />

        <main className="flex-grow pb-20 relative z-10" style={{ paddingTop: '140px' }}>
          {/* Animated Background Orbs */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-background to-background pointer-events-none" />
          <motion.div 
            animate={{ y: [0, -30, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-40 left-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"
          />
          <motion.div 
            animate={{ y: [0, 30, 0], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-40 right-20 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"
          />

          <div className="container-custom max-w-7xl relative z-10 px-4 sm:px-6">
            {/* 1. Hero Section */}
            <motion.section 
              className="py-12 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="text-left">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800/50 border border-black/5 dark:border-white/5 mb-6">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                  <span className="text-xs md:text-sm font-bold tracking-wide uppercase text-zinc-900 dark:text-white">Desarrollador & Estratega</span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter text-zinc-900 dark:text-white leading-[1.1]">
                  Código que <br className="hidden sm:block" /> Construye Negocios.
                </h1>
                <p className="text-lg md:text-xl text-zinc-700 dark:text-zinc-300 font-medium leading-relaxed max-w-xl text-balance">
                  No solo construyo sitios web; diseño motores de crecimiento. Mi enfoque combina estética premium con ingeniería de precisión para que tu marca destaque en cualquier dispositivo.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full rounded-[2rem] overflow-hidden group shadow-xl border border-black/5 dark:border-white/5">
                <div className="absolute inset-0 bg-zinc-900 dark:bg-zinc-100"></div>
                {/* Decorative abstract elements */}
                <div className="absolute top-10 right-10 w-32 h-32 bg-blue-500/30 rounded-full blur-[60px] group-hover:bg-blue-500/50 transition-all duration-700"></div>
                <div className="absolute bottom-10 left-10 w-48 h-48 bg-purple-500/30 rounded-full blur-[80px] group-hover:bg-purple-500/50 transition-all duration-700"></div>
                <div className="absolute inset-4 lg:inset-6 border border-white/10 dark:border-black/10 rounded-[1.5rem] flex flex-col justify-end p-6 lg:p-8 bg-black/20 dark:bg-white/20 backdrop-blur-sm">
                  <div className="text-white dark:text-zinc-900 text-3xl font-black mb-2">Pasión por el detalle</div>
                  <div className="text-white/90 dark:text-zinc-700 text-lg md:text-xl font-medium">Cada píxel importa. Cada milisegundo cuenta.</div>
                </div>
              </motion.div>
            </motion.section>

            {/* 2. Mi Historia / Quién Soy */}
            <motion.section 
              className="mt-12 md:mt-20 py-16 md:py-24 max-w-4xl mx-auto"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="text-left mb-12">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-zinc-900 dark:text-white">Mi Historia</h2>
                <div className="w-20 h-2 bg-blue-500 rounded-full"></div>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="text-zinc-700 dark:text-zinc-300 font-medium text-lg md:text-xl leading-relaxed space-y-6">
                <p>
                  Hola, soy Martín. Hace años me di cuenta de un problema enorme en la industria digital: la mayoría de los sitios web son solo tarjetas de presentación glorificadas. Se ven bonitos, pero <strong className="text-zinc-900 dark:text-white font-black">no generan ventas ni clientes reales</strong>.
                </p>
                <p>
                  Comencé mi viaje como desarrollador web con una misión clara: cerrar la brecha entre el diseño impactante y el rendimiento comercial. Mi objetivo es que cada línea de código que escribo tenga un propósito estratégico para tu negocio.
                </p>

                
                <p>
                  Trabajo como freelance porque me permite tener un trato directo, honesto y sin filtros contigo. Cuando trabajamos juntos, no hablas con un gestor de cuentas ni con un intermediario; hablas directamente con la persona que está construyendo el motor de tu negocio.
                </p>
              </motion.div>
            </motion.section>



            {/* 4. Final CTA */}
            <motion.section 
              className="py-20 md:py-32 text-center flex flex-col items-center border-t border-border/10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-8 tracking-tight text-balance">
                ¿Listo para escalar tu proyecto?
              </h2>
              <button 
                onClick={() => {
                  navigate('/');
                  setTimeout(() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="group relative inline-flex items-center justify-center w-full max-w-sm md:w-auto md:max-w-none gap-3 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold px-8 py-4 md:px-10 md:py-5 rounded-full overflow-hidden transition-transform hover:scale-105 shadow-lg whitespace-nowrap"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-300"></div>
                <span className="relative z-10 text-base md:text-lg">Iniciemos tu proyecto hoy</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.section>
          </div>
        </main>

        <Footer />
        <BackToTop />
      </div>
    </>
  );
};

export default AboutPage;

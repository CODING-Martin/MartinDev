import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Database, Check, ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../config/animations';
import GlareHover from './GlareHover';

const Services = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const serviceCategories = [
    {
      title: "Páginas Web Profesionales",
      description: "Creamos experiencias web inmersivas y de alto rendimiento.",
      icon: Globe,
      features: [
        "Diseño UX/UI Personalizado",
        "Desarrollo Responsive y Móvil",
        "Optimización SEO Avanzada",
        "Integración E-commerce",
        "Velocidad de Carga Ultra-rápida"
      ],
      cta: "Pedir Cotización Web",
      gradient: "from-zinc-200 to-zinc-50 dark:from-zinc-800 dark:to-zinc-950"
    },
    {
      title: "Soluciones CRM",
      description: "Centraliza y potencia la relación con tus clientes.",
      icon: Database,
      features: [
        "Gestión de Leads y Contactos",
        "Automatización de Ventas",
        "Reportes y Analíticas en Tiempo Real",
        "Integración con Email Marketing",
        "Pipeline de Ventas Visual"
      ],
      cta: "Pedir Cotización CRM",
      gradient: "from-zinc-300 to-zinc-100 dark:from-zinc-700 dark:to-zinc-900"
    }
  ];

  return (
    <section id="services" className="section-padding bg-background relative overflow-hidden">
      {/* Fixed Light/Dark mode radial background (Grayscale) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-100 via-white to-white dark:from-zinc-800/30 dark:via-zinc-950 dark:to-zinc-950 pointer-events-none" />
      
      {/* Extra: Animated Background Blobs (Grayscale) */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 w-[500px] h-[500px] bg-zinc-200/50 dark:bg-zinc-800/20 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-zinc-300/30 dark:bg-zinc-800/20 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3"
      />

      <div className="container-custom relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-zinc-900 dark:text-white">Nuestros Servicios</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Soluciones tecnológicas integrales diseñadas para escalar tu negocio
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {serviceCategories.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="relative h-full"
            >
              {/* Ambient Glow Background Animation */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0.15, 0.35, 0.15] 
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5
                }}
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-[2.5rem] blur-2xl pointer-events-none opacity-40 dark:opacity-20`}
              />

              {/* Floating Card Wrapper */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.4
                }}
                whileHover={{ y: -16, scale: 1.02 }}
                className="h-full relative z-10"
              >
                <GlareHover
                  width="100%"
                  height="100%"
                  background="transparent"
                  borderColor="transparent"
                  glareColor="#71717A"
                  glareOpacity={0.1}
                  glareAngle={-30}
                  glareSize={300}
                  transitionDuration={600}
                  playOnce={false}
                  className="p-8 md:p-12 rounded-[2.5rem] border border-black/[0.06] dark:border-white/10 bg-white/80 dark:bg-zinc-900/60 backdrop-blur-md shadow-xl dark:shadow-none hover:border-zinc-300 dark:hover:border-zinc-600 transition-all duration-300 group flex flex-col h-full overflow-hidden"
                >
                  {/* Decorative corner gradient */}
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${service.gradient} opacity-20 dark:opacity-10 blur-3xl rounded-full -mr-20 -mt-20 transition-opacity group-hover:opacity-30 dark:group-hover:opacity-20`} />
                  
                  <div className="relative z-10 flex-grow">
                    {/* Floating Icon Container */}
                    <motion.div 
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} p-[1px] flex items-center justify-center mb-8 shadow-sm group-hover:shadow-md transition-all duration-300`}
                    >
                      <div className="w-full h-full bg-white dark:bg-zinc-900 rounded-2xl flex items-center justify-center">
                        <service.icon className="w-10 h-10 text-zinc-900 dark:text-white" />
                      </div>
                    </motion.div>
                    
                    {/* Solid Title (No colorful gradient text) */}
                    <h3 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-900 dark:text-white transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-10 text-lg leading-relaxed">{service.description}</p>
                    
                    <ul className="space-y-4 mb-10">
                      {service.features.map((feature, i) => (
                        <motion.li 
                          key={i} 
                          className="flex items-center gap-4 text-muted-foreground"
                          whileHover={{ x: 5 }}
                        >
                          <div className={`bg-gradient-to-br ${service.gradient} rounded-full p-1.5 shadow-sm border border-black/5 dark:border-white/5`}>
                            <Check size={14} className="text-zinc-800 dark:text-zinc-200" />
                          </div>
                          <span className="font-medium text-gray-700 dark:text-zinc-300">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <motion.button 
                    onClick={scrollToContact}
                    whileHover={{ x: 10 }}
                    className="mt-auto inline-flex items-center gap-3 font-bold text-lg text-zinc-900 dark:text-white group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-all cursor-pointer"
                  >
                    {service.cta} 
                    <ArrowRight size={22} className="text-zinc-900 dark:text-white group-hover:translate-x-2 transition-transform" />
                  </motion.button>
                </GlareHover>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
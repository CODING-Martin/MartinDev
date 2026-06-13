import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Zap, TrendingUp, LifeBuoy, ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../config/animations';
import GlareHover from './GlareHover';

const benefits = [
  {
    icon: Monitor,
    title: "Presencia Digital Profesional",
    description: "Diseños web impactantes que reflejan la calidad de tu marca y capturan la atención de tus clientes."
  },
  {
    icon: Zap,
    title: "Automatización de Procesos",
    description: "Sistemas CRM que ahorran tiempo automatizando tareas repetitivas y organizando tu flujo de trabajo."
  },
  {
    icon: TrendingUp,
    title: "Aumento de Conversiones",
    description: "Estrategias digitales enfocadas en convertir visitantes en clientes leales y recurrentes."
  },
  {
    icon: LifeBuoy,
    title: "Soporte Especializado",
    description: "Equipo técnico disponible para asegurar que tus sistemas funcionen perfectamente 24/7."
  }
];

const ValueProposition = () => {
  return (
    <section className="bg-slate-50/50 dark:bg-zinc-950/20 py-20 border-b border-border/10">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-widest text-xs uppercase block mb-3">
            Lo que hago
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-foreground mb-4 leading-tight">
            Soluciones digitales que impulsan tu negocio
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Combino tecnología, estrategia y diseño para ayudarte a crecer, automatizar procesos y convertir más clientes.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              custom={index}
              className="h-full relative"
            >
              {/* Ambient Glow Background Animation */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0.1, 0.3, 0.1] 
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5
                }}
                className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl blur-2xl dark:from-blue-600/20 dark:to-purple-600/20 pointer-events-none"
              />
              
              {/* Floating Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.4
                }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="h-full relative z-10"
              >
                <GlareHover
                  width="100%"
                  height="100%"
                  background="transparent"
                  borderColor="transparent"
                  glareColor="#3B82F6"
                  glareOpacity={0.15}
                  glareAngle={-30}
                  glareSize={250}
                  transitionDuration={600}
                  playOnce={false}
                  className="p-8 rounded-3xl border border-black/[0.06] dark:border-white/10 bg-white dark:bg-zinc-900/50 backdrop-blur-sm shadow-sm dark:shadow-none hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300 group flex flex-col h-full"
                >
                  {/* Icon Container */}
                  <motion.div 
                    className="w-14 h-14 bg-blue-50 dark:bg-blue-950/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-100 dark:group-hover:bg-blue-950/50 transition-colors"
                    whileHover={{ rotate: 15, scale: 1.1 }}
                  >
                    <benefit.icon className="text-blue-900 dark:text-blue-400 w-7 h-7" />
                  </motion.div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-foreground">
                    {benefit.title}
                  </h3>
                  
                  {/* Divider Line */}
                  <div className="w-8 h-[2px] bg-blue-500 mt-3 mb-5"></div>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </GlareHover>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ValueProposition;
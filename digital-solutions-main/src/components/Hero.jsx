import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../config/animations';
import { BlurFade } from './ui/blur-fade';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent">
      {/* El fondo de GLSL Hills provisto desde HomePage se verá a través de este contenedor transparente */}



      <div className="container-custom relative z-10 text-center pt-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="inline-block mb-4 px-4 py-1.5 rounded-full border border-border/20 bg-foreground/5 backdrop-blur-sm">
            <span className="text-foreground font-semibold tracking-wider text-sm uppercase">Innovación Digital</span>
          </motion.div>
          
          <BlurFade delay={0.25} inView>
            <h1 className="font-semibold text-5xl md:text-7xl whitespace-pre-wrap text-foreground leading-tight mb-6">
              <span className="italic text-4xl md:text-6xl font-thin text-muted-foreground">
                Designs That Speak <br />
              </span>
              Louder Than Words
            </h1>
          </BlurFade>

          <motion.p 
            variants={fadeInUp}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            We craft stunning visuals and user-friendly experiences that <br className="hidden md:block" />
            help your brand stand out and connect with your audience.
          </motion.p>

          <motion.div 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact').scrollIntoView({behavior: 'smooth'})}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-foreground rounded-full font-bold text-lg flex items-center gap-2 transition-all shadow-lg shadow-blue-900/50"
            >
              Hablemos de tu Proyecto <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-foreground/50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
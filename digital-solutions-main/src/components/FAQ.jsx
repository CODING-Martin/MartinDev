import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircleQuestion } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../config/animations';

const faqs = [
  {
    question: "¿Cuánto tiempo toma desarrollar una página web?",
    answer: "Dependiendo de la complejidad, una landing page puede estar lista en 1-2 semanas, mientras que un sitio corporativo completo o e-commerce puede tomar de 4 a 8 semanas."
  },
  {
    question: "¿Incluyen el servicio de hosting y dominio?",
    answer: "Sí, nuestros planes Profesional y Empresarial incluyen hosting premium por el primer año. También te asesoramos en la compra de tu dominio."
  },
  {
    question: "¿Es el CRM compatible con mis herramientas actuales?",
    answer: "Nuestro CRM es altamente flexible y puede integrarse vía API con herramientas populares como Mailchimp, Google Workspace, Zapier y más."
  },
  {
    question: "¿Ofrecen soporte después de terminar el proyecto?",
    answer: "Absolutamente. Ofrecemos periodos de garantía y planes de mantenimiento mensual para asegurar que tu sitio o sistema siga funcionando perfectamente."
  },
  {
    question: "¿Los sitios web están optimizados para móviles?",
    answer: "Sí, todos nuestros desarrollos siguen la filosofía 'Mobile First', asegurando que se vean y funcionen perfectamente en cualquier dispositivo."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="section-padding bg-background relative overflow-hidden">
      {/* Subtle Animated Background Elements to remove the "stillness" */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-zinc-100 via-transparent to-transparent dark:from-zinc-900/30 dark:via-background dark:to-background pointer-events-none" />
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-96 h-96 bg-zinc-300/30 dark:bg-zinc-800/20 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 w-96 h-96 bg-zinc-400/20 dark:bg-zinc-700/20 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="container-custom max-w-4xl relative z-10">
        <motion.div 
          className="text-center mb-16 flex flex-col items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <motion.div 
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800/50 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-black/5 dark:border-white/5"
          >
            <MessageCircleQuestion className="w-8 h-8 text-zinc-900 dark:text-zinc-100" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-zinc-900 dark:text-white tracking-tight">Preguntas Frecuentes</h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl text-balance">
            Resolvemos tus dudas antes de empezar para que tomes la mejor decisión con total transparencia.
          </p>
        </motion.div>

        <motion.div 
          className="space-y-4 md:space-y-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`border rounded-2xl overflow-hidden transition-all duration-500 ${
                  isActive 
                    ? "bg-white dark:bg-zinc-900/80 shadow-lg border-zinc-300 dark:border-zinc-700 scale-[1.02] md:scale-[1.01]" 
                    : "bg-zinc-50/50 dark:bg-zinc-900/30 shadow-sm border-black/5 dark:border-white/5 hover:bg-white dark:hover:bg-zinc-900/50 hover:border-zinc-200 dark:hover:border-zinc-700/50"
                }`}
              >
                <button
                  onClick={() => setActiveIndex(isActive ? null : index)}
                  className="w-full flex justify-between items-center p-6 md:p-8 text-left group"
                >
                  <span className={`text-lg md:text-xl font-bold pr-8 transition-colors duration-300 ${
                    isActive ? "text-zinc-900 dark:text-white" : "text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white"
                  }`}>
                    {faq.question}
                  </span>
                  <motion.div 
                    animate={{ rotate: isActive ? 180 : 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                      isActive 
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900" 
                        : "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 group-hover:bg-zinc-300 dark:group-hover:bg-zinc-700"
                    }`}
                  >
                    {isActive ? <Minus size={20} strokeWidth={2.5} /> : <Plus size={20} strokeWidth={2.5} />}
                  </motion.div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 md:p-8 md:pt-0">
                        <div className="w-12 h-[2px] bg-zinc-300 dark:bg-zinc-700 mb-6"></div>
                        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Loader2, Instagram, Github } from 'lucide-react';
import { fadeInUp, slideInLeft, slideInRight } from '../config/animations';

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Web',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert('¡Mensaje enviado! Nos pondremos en contacto contigo en breve.');
      setFormData({
        name: '',
        email: '',
        company: '',
        service: 'Web',
        message: ''
      });
    }, 2000);
  };

  return (
    <section id="contact" className="section-padding bg-background border-t border-border/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-zinc-900 dark:text-white tracking-tight">Hablemos de tu próximo proyecto</h2>
            <p className="text-muted-foreground mb-12 text-base md:text-lg leading-relaxed text-balance">
              Estoy listo para colaborar con tu equipo. Completa el formulario y me pondré en contacto contigo a la brevedad para discutir cómo puedo ayudar a tu negocio a escalar.
            </p>

            <div className="space-y-4">
              {/* Email Card */}
              <a href="mailto:hola@digitalsolutions.com" className="group flex items-center gap-5 p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-black/5 dark:border-white/5 hover:bg-white dark:hover:bg-zinc-900/80 hover:border-red-200 dark:hover:border-red-900/50 hover:shadow-xl hover:shadow-red-500/10 transition-all duration-500">
                <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 bg-zinc-100 dark:bg-zinc-800 group-hover:bg-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-sm group-hover:shadow-red-500/30">
                  <Mail className="w-5 h-5 md:w-6 md:h-6 text-zinc-600 dark:text-zinc-400 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-zinc-900 dark:text-white mb-1 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">Email</h4>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">hola@digitalsolutions.com</p>
                </div>
              </a>

              {/* Instagram Card */}
              <a href="https://instagram.com/digitalsolutions" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-black/5 dark:border-white/5 hover:bg-white dark:hover:bg-zinc-900/80 hover:border-pink-200 dark:hover:border-pink-900/50 hover:shadow-xl hover:shadow-pink-500/10 transition-all duration-500">
                <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 bg-zinc-100 dark:bg-zinc-800 group-hover:bg-gradient-to-tr group-hover:from-yellow-400 group-hover:via-pink-500 group-hover:to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-sm group-hover:shadow-pink-500/30">
                  <Instagram className="w-5 h-5 md:w-6 md:h-6 text-zinc-600 dark:text-zinc-400 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-zinc-900 dark:text-white mb-1 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-500">Instagram</h4>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">@digitalsolutions</p>
                </div>
              </a>

              {/* GitHub Card */}
              <a href="https://github.com/martin" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-black/5 dark:border-white/5 hover:bg-white dark:hover:bg-zinc-900/80 hover:border-zinc-300 dark:hover:border-zinc-600 hover:shadow-xl transition-all duration-500">
                <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 bg-zinc-100 dark:bg-zinc-800 group-hover:bg-zinc-900 dark:group-hover:bg-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-sm">
                  <Github className="w-5 h-5 md:w-6 md:h-6 text-zinc-600 dark:text-zinc-400 group-hover:text-white dark:group-hover:text-zinc-900 transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-zinc-900 dark:text-white mb-1 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">GitHub</h4>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">github.com/martin</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-foreground/5 border border-border/10 rounded-3xl p-8 md:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-muted-foreground mb-2">Nombre</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-background/50 border border-border/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-muted-foreground mb-2">Empresa <span className="text-gray-600 font-normal">(opcional)</span></label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-background/50 border border-border/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    placeholder="Nombre de tu empresa"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-muted-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-background/50 border border-border/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-muted-foreground mb-2">Servicio de interés</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-background/50 border border-border/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  >
                    <option value="Web" className="bg-background text-foreground font-medium py-2">Página Web</option>
                    <option value="CRM" className="bg-background text-foreground font-medium py-2">Sistema CRM</option>
                    <option value="Ecommerce" className="bg-background text-foreground font-medium py-2">E-commerce</option>
                    <option value="Otro" className="bg-background text-foreground font-medium py-2">Otro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-muted-foreground mb-2">Mensaje</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-background/50 border border-border/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                  placeholder="Cuéntanos sobre tu proyecto..."
                />
              </div>

              <motion.button
                whileHover={!isLoading ? { scale: 1.02 } : {}}
                whileTap={!isLoading ? { scale: 0.98 } : {}}
                disabled={isLoading}
                type="submit"
                className="w-full bg-zinc-900 hover:bg-black text-white dark:bg-zinc-100 dark:text-black dark:hover:bg-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Enviando...
                  </>
                ) : (
                  <>
                    Enviar Mensaje <Send size={20} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
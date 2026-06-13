import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Loader2, Linkedin, Github } from 'lucide-react';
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-foreground">Hablemos de tu próximo proyecto</h2>
            <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
              Estoy listo para colaborar con tu equipo. Completa el formulario y me pondré en contacto contigo a la brevedad para discutir cómo puedo ayudar a tu agencia.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-4 bg-blue-500/10 rounded-xl text-foreground">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-1">Email</h4>
                  <a href="mailto:hola@digitalsolutions.com" className="text-muted-foreground hover:text-foreground transition-colors">
                    hola@digitalsolutions.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-4 bg-blue-500/10 rounded-xl text-foreground">
                  <Linkedin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-1">LinkedIn</h4>
                  <a href="https://linkedin.com/in/martin" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    linkedin.com/in/martin
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-4 bg-gray-500/10 rounded-xl text-muted-foreground">
                  <Github size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-1">GitHub</h4>
                  <a href="https://github.com/martin" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    github.com/martin
                  </a>
                </div>
              </div>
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
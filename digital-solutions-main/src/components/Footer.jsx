import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

// X (Twitter) icon component
const XIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

// TikTok icon component
const TikTok = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 pt-20 pb-10 border-t border-border/10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div>
            <div className="text-2xl font-black text-foreground mb-6">
              MARTÍN<span className="text-foreground">DEV</span>
            </div>
            <p className="text-muted-foreground mb-6">
              Desarrollador web freelance ayudando a agencias a crear experiencias digitales excepcionales.
            </p>
            <div className="flex gap-4">
              {[Facebook, XIcon, Instagram, TikTok].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, color: '#3B82F6' }}
                  className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center text-muted-foreground hover:bg-white/10 transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-foreground font-bold text-lg mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-4 text-muted-foreground">
              {[
                { name: 'Acerca de mí', href: '/acerca-de', isExternal: true },
                { name: 'Servicios', href: '#services', isExternal: false },
                { name: 'Testimonios', href: '#testimonials', isExternal: false },
                { name: 'Contacto', href: '#contact', isExternal: false }
              ].map((link) => (
                <li key={link.name}>
                  {link.isExternal ? (
                    <Link to={link.href} className="hover:text-foreground transition-colors" onClick={() => window.scrollTo(0,0)}>
                      {link.name}
                    </Link>
                  ) : (
                    <a href={link.href} className="hover:text-foreground transition-colors">
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-foreground font-bold text-lg mb-6">Legal</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Privacidad</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Términos</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Cookies</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-foreground font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-muted-foreground mb-4 text-sm">Suscríbete para recibir las últimas novedades tecnológicas.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="bg-foreground/5 border border-border/10 rounded-2xl px-4 py-3 text-foreground text-sm focus:outline-none focus:border-blue-500"
              />
              <button className="bg-white text-black font-bold py-3 rounded-2xl hover:bg-gray-200 transition-colors text-sm">
                Suscribirse
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-border/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Martín Dev. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            Hecho con <Heart size={14} className="text-foreground fill-current" /> en Argentina
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
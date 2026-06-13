# WebCore/LineStack 

Sitio web profesional WebCore/LineStack - Desarrollo web y sistemas a medida.

## Tecnologías

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3001](http://localhost:3001) (o el puerto configurado, por defecto 3001 en este proyecto) en tu navegador.

## Producción

```bash
npm run build
npm start
```

## Estructura del proyecto

El proyecto contiene componentes y layouts estructurados de la siguiente manera:
- `/app` - Páginas y layouts de Next.js (App Router)
- `/components` - Componentes React reutilizables (secciones del sitio como Header, Hero, Services, Portfolio, Pricing, FAQ, Contact, Footer)
- `/lib` - Utilidades y helpers
- `/public` - Archivos estáticos

## 🌟 Secciones Incluidas

- **Header** - Navegación responsiva
- **Hero** - Presentación con animaciones
- **Value Proposition** - Propuesta de valor
- **Services** - Servicios ofrecidos
- **Portfolio** - Proyectos realizados
- **Pricing** - Planes y precios
- **Testimonials** - Reseñas de clientes
- **FAQ** - Preguntas frecuentes
- **Contact** - Formulario de contacto
- **Footer** - Información adicional

## 🎨 Personalización

### Colores
Edita `tailwind.config.js` para cambiar la paleta de colores.

### Contenido
Los datos de contacto y secciones están en los componentes individuales para una fácil modificación.
Por ejemplo, puedes actualizar los datos de contacto en `components/sections/contact.tsx` o en la sección correspondiente.

### Animaciones
Las animaciones están configuradas en `src/config/animations.js` o definidas en los estilos.

## 📱 Responsive

Totalmente responsivo - se adapta a todos los dispositivos.

## 🔒 Independiente

- Sin dependencias de Hostinger
- Sin APIs externas requeridas
- Funciona 100% local
- Fácil de migrar a cualquier hosting

## 📈 SEO Optimizado

- Meta tags configurados
- URLs amigables
- Estructura semántica
- Performance optimizado

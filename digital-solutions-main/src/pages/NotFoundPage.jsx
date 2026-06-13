import React from 'react';
import { Link } from 'react-router-dom';
import { Glitchy404 } from '../components/ui/glitchy-404-1';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden relative">
      <div className="absolute top-8 left-8">
        <Link to="/" className="text-black font-bold hover:underline">← Volver al inicio</Link>
      </div>
      <Glitchy404 width={800} height={232} color="#000" />
      <p className="mt-8 text-black font-medium text-xl text-center px-4">
        La página que buscas no existe o ha ocurrido un error.
      </p>
    </div>
  );
};

export default NotFoundPage;

import { Link } from 'react-router-dom';

// PAGINA 404: cualquier URL que no exista (ruta comodin "*")
function NoEncontrada() {
  return (
    <section className="text-center">
      <h2>Página no encontrada 🐾</h2>
      <p>La dirección que escribiste no existe en MiPatita Shop.</p>
      <Link to="/" className="btn btn-patita">Volver al inicio</Link>
    </section>
  );
}

export default NoEncontrada;

// 1. Importamos useState (la memoria de React) en la primera línea
import { useState } from 'react';
import { productos } from './data';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  // 2. Creamos el "Estado". Por defecto, le decimos que inicie en 'Todas'
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');

  const numeroVendedor = "524741050849";

  const enviarWhatsApp = (nombreProducto, nombreFoto) => {
  const mensaje = `Hola, estoy interesado en esta prenda: ${nombreProducto} (Ref: ${nombreFoto}). ¿Me podrías dar más información?`;
  const url = `https://wa.me/${numeroVendedor}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, '_blank');
};

  // 3. LA LÓGICA DEL FILTRO: 
  // Si la categoría es 'Todas', muestra el inventario completo. 
  // Si no, crea una nueva lista solo con los que coincidan con la categoría elegida.
  const productosFiltrados = categoriaActiva === 'Todas'
  ? productos
  : productos.filter((producto) =>
      Array.isArray(producto.categoria)
        ? producto.categoria.includes(categoriaActiva)
        : producto.categoria === categoriaActiva
    );

  return (
    <div>
      <Navbar />
      <div className="catalogo-container">
        <h1 className="catalogo-titulo">Piezas Disponibles</h1>

        {/* 4. LOS BOTONES DE FILTRO */}
        <div className="filtros-container">
          {['Todas', 'Hombres', 'Mujeres', ].map((cat) => (
            <button
              key={cat}
              // Si el botón coincide con la categoría activa, se "pinta" para resaltarlo
              className={`btn-filtro ${categoriaActiva === cat ? 'activo' : ''}`}
              onClick={() => setCategoriaActiva(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-productos">
          {/* 5. AHORA DIBUJAMOS LOS PRODUCTOS FILTRADOS, NO TODOS */}
          {productosFiltrados.map((producto) => (
            <ProductCard
              key={producto.id}
              producto={producto}
              enviarWhatsApp={enviarWhatsApp}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaWhatsapp } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ producto, enviarWhatsApp }) => {
  const listaDeFotos = producto.imagenes ? producto.imagenes : [producto.imagen];
  const [indiceFoto, setIndiceFoto] = useState(0);
  const [imagenAmpliada, setImagenAmpliada] = useState(null);
  const [zoomActivo, setZoomActivo] = useState(false);

  const obtenerNombreFoto = (ruta) => {
    if (!ruta) return '';
    return ruta.split('/').pop().replace(/\.[^/.]+$/, '');
  };

  const fotoActual = obtenerNombreFoto(listaDeFotos[indiceFoto]);

  const cerrarModal = () => {
    setImagenAmpliada(null);
    setZoomActivo(false);
  };

  // Permite cerrar el zoom con la tecla Escape en PC
  useEffect(() => {
    if (!imagenAmpliada) return;
    const manejarTecla = (e) => {
      if (e.key === 'Escape') cerrarModal();
    };
    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [imagenAmpliada]);

  return (
    <div className="tarjeta">
      <Swiper
        modules={[Pagination]}
        spaceBetween={10}
        slidesPerView={1}
        pagination={{ clickable: true }}
        className="carrusel-fotos"
        onSlideChange={(swiper) => setIndiceFoto(swiper.activeIndex)}
      >
        {listaDeFotos.map((foto, index) => (
          <SwiperSlide key={index}>
            <img
              src={foto}
              alt={`${producto.nombre} - vista ${index + 1}`}
              className="img-ampliable"
              onClick={() => setImagenAmpliada(foto)}
              loading="lazy"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <h3>{producto.nombre}</h3>
      <p>{producto.precio}</p>

      <button
        className="btn-whatsapp"
        onClick={() => enviarWhatsApp(producto.nombre, fotoActual)}
      >
        <FaWhatsapp size={20} /> Me interesa (WhatsApp)
      </button>

      {/* Visor en pantalla completa con zoom */}
      {imagenAmpliada &&
        createPortal(
          <div className="modal-zoom-fondo" onClick={cerrarModal}>
            <button
              className="modal-zoom-cerrar"
              onClick={cerrarModal}
              aria-label="Cerrar imagen"
            >
              ✕
            </button>

            <img
              src={imagenAmpliada}
              alt={producto.nombre}
              className={`modal-zoom-imagen ${zoomActivo ? 'con-zoom' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setZoomActivo(!zoomActivo);
              }}
            />

            <span className="modal-zoom-ayuda">
              {zoomActivo
                ? 'Toca la imagen para alejar'
                : 'Toca la imagen para hacer más zoom'}
            </span>
          </div>,
          document.body
        )}
    </div>
  );
};

export default ProductCard;
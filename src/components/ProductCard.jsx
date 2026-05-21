import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaWhatsapp } from 'react-icons/fa';    // 1. Agrega esta línea para traer el icono de FontAwesome (fa)
import './ProductCard.css';

const ProductCard = ({ producto, enviarWhatsApp }) => {

    // PROGRAMACIÓN DEFENSIVA: 
    // Le decimos: "Si el producto tiene la lista de 'imagenes', úsala. 
    // Si no la tiene, agarra su 'imagen' vieja y métela dentro de una lista temporal para que el código no explote".
    const listaDeFotos = producto.imagenes ? producto.imagenes : [producto.imagen];

    return (
        <div className="tarjeta">

            <Swiper
                modules={[Pagination]}
                spaceBetween={10}
                slidesPerView={1}
                pagination={{ clickable: true }}
                className="carrusel-fotos"
            >
                {/* Ahora usamos nuestra lista protegida 'listaDeFotos' en lugar de 'producto.imagenes' */}
                {listaDeFotos.map((foto, index) => (
                    <SwiperSlide key={index}>
                        <img
                            src={foto}
                            alt={`${producto.nombre} - vista ${index + 1}`}
                            onClick={() => enviarWhatsApp(producto.nombre)}
                            loading='lazy'
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            <h3>{producto.nombre}</h3>
            <p>{producto.precio}</p>

            <button
                className="btn-whatsapp"
                onClick={() => enviarWhatsApp(producto.nombre)}
            >
                <FaWhatsapp size={20} /> Me interesa (WhatsApp)
            </button>
        </div>
    );
};

export default ProductCard;
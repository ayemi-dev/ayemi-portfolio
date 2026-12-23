import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { IconoFlechaDerecha, IconoFlechaIzquierda } from '../../components/marca/Iconos';
import { urlMedio } from '../../config/proyectos';

/**
 * Marcos para enseñar software · portafolio 4.0 (luz-portafolio.css)
 *
 *   MarcoNavegador ... captura de escritorio dentro de una ventana con barra
 *   MarcoTelefono .... captura de móvil dentro de un teléfono con isla
 *   Carrusel ......... fila con desplazamiento por pasos y dos botones
 *
 * El marco es decoración: la imagen conserva su `alt` y su tamaño real
 * (`width`/`height`) para que no haya saltos al cargar.
 */

const Imagen = ({ slug, imagen, idioma, prioridad, className }) => (
  <img
    src={urlMedio(slug, imagen.src)}
    width={imagen.ancho}
    height={imagen.alto}
    alt={imagen.alt?.[idioma] ?? ''}
    loading={prioridad ? 'eager' : 'lazy'}
    decoding="async"
    className={className}
  />
);

/** `recorte`: la captura llena un 16:10 desde arriba (tarjetas de la galería,
    donde una página completa muy alta estiraría la tarjeta). */
export const MarcoNavegador = ({ slug, imagen, idioma, prioridad = false, recorte = false, className = '' }) => (
  <div className={`luz-marco ${className}`} data-recorte={recorte ? '' : undefined}>
    <div className="luz-marco-barra" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
    <div className="overflow-hidden">
      <Imagen slug={slug} imagen={imagen} idioma={idioma} prioridad={prioridad} className="luz-marco-imagen" />
    </div>
  </div>
);

export const MarcoTelefono = ({ slug, imagen, idioma, className = '' }) => (
  <div className={`luz-telefono ${className}`}>
    <Imagen slug={slug} imagen={imagen} idioma={idioma} />
  </div>
);

/**
 * Carrusel accesible: la fila se recorre con el teclado (recibe el foco) y
 * con los botones, que avanzan una pieza. Con movimiento reducido el
 * desplazamiento es inmediato (luz-portafolio.css).
 */
export const Carrusel = ({ etiqueta, telefonos = false, children }) => {
  const { t } = useTranslation();
  const fila = useRef(null);

  const mover = (direccion) => {
    const el = fila.current;
    if (!el) return;
    const pieza = el.firstElementChild;
    const paso = pieza ? pieza.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: direccion * paso });
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-mono text-etiqueta uppercase text-texto-suave">{etiqueta}</h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => mover(-1)}
            className="luz-pildora ay-toque grid h-10 w-10 cursor-pointer place-items-center text-texto-suave hover:text-texto"
          >
            <IconoFlechaIzquierda tamano={16} />
            <span className="sr-only">{t('caso.anterior')}</span>
          </button>
          <button
            type="button"
            onClick={() => mover(1)}
            className="luz-pildora ay-toque grid h-10 w-10 cursor-pointer place-items-center text-texto-suave hover:text-texto"
          >
            <IconoFlechaDerecha tamano={16} />
            <span className="sr-only">{t('caso.siguiente')}</span>
          </button>
        </div>
      </div>
      <div
        ref={fila}
        role="region"
        aria-label={etiqueta}
        tabIndex={0}
        className="luz-carrusel mt-4"
        data-telefonos={telefonos ? '' : undefined}
      >
        {children}
      </div>
    </div>
  );
};

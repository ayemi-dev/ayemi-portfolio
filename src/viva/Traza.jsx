import { useEffect, useRef, useState } from 'react';
import { enCaptura } from './modos';

/**
 * La Traza · propuesta 3.0, §2.3 bis
 *
 * La Vía sale del logotipo y recorre la portada de arriba abajo por el margen
 * izquierdo. Cada elemento con `data-nodo` dentro del contenedor es una
 * parada: ahí la pista cambia de carril con un codo de 45° y enciende un nodo.
 * El último nodo es la salida, en Cobre.
 *
 * Movimiento de trazo (§3.13, 3.0): se dibuja al ritmo del desplazamiento y
 * subir lo deshace. Con prefers-reduced-motion o en captura aparece completa.
 *
 * Normas: una sola Traza por pieza, continua; no pasa por debajo de texto
 * (vive en el margen, fuera del contenido); trazo encendido ≥ 3:1.
 */

const CARRIL_A = 10;
const CARRIL_B = 22;
const CODO = 14; // largo del tramo a 45°

export const Traza = ({ contenedor }) => {
  const [geo, setGeo] = useState(null);
  const camino = useRef(null);
  const encendido = useRef(null);
  const pulso = useRef(null);
  const nodos = useRef([]);

  // Geometría: se recalcula cuando cambia el alto del contenido.
  useEffect(() => {
    const raiz = contenedor.current;
    if (!raiz) return undefined;
    const medir = () => {
      const base = raiz.getBoundingClientRect().top + window.scrollY;
      const paradas = [...raiz.querySelectorAll('[data-nodo]')].map(
        (el) => el.getBoundingClientRect().top + window.scrollY - base + 40
      );
      const alto = raiz.scrollHeight;
      // Camino: baja por un carril y, en cada parada, cruza al otro a 45°.
      let x = CARRIL_A;
      let d = `M ${x} 0`;
      const puntos = [];
      paradas.forEach((y, i) => {
        const otro = x === CARRIL_A ? CARRIL_B : CARRIL_A;
        d += ` L ${x} ${y - CODO} L ${otro} ${y}`;
        x = otro;
        puntos.push({ x, y, salida: i === paradas.length - 1 });
      });
      // Termina en la salida (el último nodo, en Cobre). Sin paradas, baja entera.
      if (!paradas.length) d += ` L ${x} ${alto - 40}`;
      setGeo({ d, alto, puntos });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(raiz);
    return () => ro.disconnect();
  }, [contenedor]);

  // Dibujo ligado al desplazamiento.
  useEffect(() => {
    if (!geo || !camino.current) return undefined;
    const total = camino.current.getTotalLength();
    const quieto =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || enCaptura();
    // Longitud del camino en la altura de cada nodo, para encenderlos.
    const largoEn = geo.puntos.map((p) => {
      let lo = 0;
      let hi = total;
      for (let i = 0; i < 24; i++) {
        const m = (lo + hi) / 2;
        if (camino.current.getPointAtLength(m).y < p.y) lo = m;
        else hi = m;
      }
      return hi;
    });

    let cuadro = 0;
    const actualizar = () => {
      cuadro = 0;
      const raiz = contenedor.current;
      if (!raiz || !encendido.current) return;
      const top = raiz.getBoundingClientRect().top;
      // La cabeza de la traza va al 60 % de la pantalla.
      const yCabeza = quieto ? geo.alto : window.innerHeight * 0.6 - top;
      let lo = 0;
      let hi = total;
      for (let i = 0; i < 22; i++) {
        const m = (lo + hi) / 2;
        if (camino.current.getPointAtLength(m).y < yCabeza) lo = m;
        else hi = m;
      }
      const largo = Math.max(0, Math.min(total, lo));
      encendido.current.style.strokeDashoffset = String(total - largo);
      const punto = camino.current.getPointAtLength(largo);
      if (pulso.current) {
        pulso.current.setAttribute('cx', punto.x);
        pulso.current.setAttribute('cy', punto.y);
        pulso.current.style.opacity = largo > 0 && largo < total ? '1' : '0';
      }
      largoEn.forEach((l, i) => {
        nodos.current[i]?.classList.toggle('viva-traza-nodo-on', largo >= l - 1);
      });
    };
    encendido.current.style.strokeDasharray = String(total);
    actualizar();
    if (quieto) return undefined;
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(actualizar);
    };
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
    };
  }, [geo, contenedor]);

  if (!geo) return null;
  return (
    <svg
      className="viva-traza pointer-events-none absolute left-0 top-0 hidden md:block"
      width="32"
      height={geo.alto}
      viewBox={`0 0 32 ${geo.alto}`}
      aria-hidden="true"
    >
      <path ref={camino} d={geo.d} className="viva-traza-apagada" />
      <path ref={encendido} d={geo.d} className="viva-traza-encendida" />
      {geo.puntos.map((p, i) => (
        <circle
          key={i}
          ref={(el) => {
            nodos.current[i] = el;
          }}
          cx={p.x}
          cy={p.y}
          r={p.salida ? 6 : 4.5}
          className={p.salida ? 'viva-traza-nodo viva-traza-salida' : 'viva-traza-nodo'}
        />
      ))}
      <circle ref={pulso} r="3.5" className="viva-traza-pulso" />
    </svg>
  );
};

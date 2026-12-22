import { useEffect, useRef, useState } from 'react';
import { enCaptura } from './modos';

/**
 * Emi vivo · propuesta 3.0, §4.9
 *
 * Devuelve la mirada y el párpado para <Emi>, y si la persona lleva 30 s sin
 * interactuar (para pasar a `reposo`).
 *
 *   · Mirada: el rostro entero se desplaza hacia el puntero, o hacia el
 *     elemento con foco si se navega con teclado. ±14 u en x, ±10 u en y.
 *   · Parpadeo: 120 ms cada 3.5 a 7 s, solo si `parpadea` (feliz, atento,
 *     celebrando).
 *   · Con prefers-reduced-motion o en modo captura no hay microgestos.
 */
export function useEmiVivo({ parpadea = true, inactividad = 30000 } = {}) {
  const ref = useRef(null);
  const [mirada, setMirada] = useState({ x: 0, y: 0 });
  const [parpado, setParpado] = useState(0);
  const [inactivo, setInactivo] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || enCaptura()) {
      return undefined;
    }
    let reloj;
    const despertar = () => {
      setInactivo(false);
      clearTimeout(reloj);
      reloj = setTimeout(() => setInactivo(true), inactividad);
    };

    const mirarA = (x, y) => {
      const caja = ref.current?.getBoundingClientRect();
      if (!caja) return;
      const cx = caja.left + caja.width / 2;
      const cy = caja.top + caja.height * 0.4;
      // 14 u de recorrido a partir de ~420 px de distancia
      setMirada({ x: ((x - cx) / 420) * 14, y: ((y - cy) / 420) * 10 });
    };

    const alMover = (e) => {
      despertar();
      mirarA(e.clientX, e.clientY);
    };
    const alFoco = (e) => {
      despertar();
      const caja = e.target?.getBoundingClientRect?.();
      if (caja) mirarA(caja.left + caja.width / 2, caja.top + caja.height / 2);
    };

    window.addEventListener('pointermove', alMover, { passive: true });
    window.addEventListener('focusin', alFoco);
    window.addEventListener('keydown', despertar);
    window.addEventListener('scroll', despertar, { passive: true });
    despertar();

    return () => {
      clearTimeout(reloj);
      window.removeEventListener('pointermove', alMover);
      window.removeEventListener('focusin', alFoco);
      window.removeEventListener('keydown', despertar);
      window.removeEventListener('scroll', despertar);
    };
  }, [inactividad]);

  useEffect(() => {
    if (!parpadea) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || enCaptura()) {
      return undefined;
    }
    let t1;
    let t2;
    const programar = () => {
      t1 = setTimeout(() => {
        setParpado(1);
        t2 = setTimeout(() => {
          setParpado(0);
          programar();
        }, 120);
      }, 3500 + Math.random() * 3500);
    };
    programar();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [parpadea]);

  return { ref, mirada, parpado, inactivo };
}

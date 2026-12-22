import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { enCaptura } from '../viva/modos';

/**
 * Efectos de luz · propuesta 4.0 (Luz y materia, §3.13 y §5.9)
 *
 * Un solo componente para todo el sitio, con tres oyentes en total:
 *
 *   puntero ...... cada [data-foco] bajo el puntero (y sus ancestros con
 *                  data-foco) recibe --mx y --my: la luz de las tarjetas
 *                  y de la portada sigue al puntero
 *   desplazar .... --progreso en <html> (barra de avance), --p en cada
 *                  [data-desplaza] (0 → 1 mientras la sección pasa) y
 *                  data-desplazado en <html> cuando la página ya bajó
 *   revelado ..... [data-revela], los h2 de cada sección y las tarjetas de
 *                  luz entran al verse (opacidad, altura y nitidez)
 *
 * Con movimiento reducido o en modo captura solo queda la luz del puntero:
 * nada se oculta ni se desplaza. El contenido prerenderizado se ve siempre;
 * el ocultamiento depende de data-luz, que se pone cuando el navegador queda
 * ocioso, y nunca oculta lo que ya está a la vista.
 */

const acotar = (v) => Math.min(1, Math.max(0, v));

export const EfectosLuz = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (enCaptura()) return undefined;
    const raiz = document.documentElement;
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const alMover = (e) => {
      let el = e.target instanceof Element ? e.target.closest('[data-foco]') : null;
      while (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
        el = el.parentElement ? el.parentElement.closest('[data-foco]') : null;
      }
    };
    document.addEventListener('pointermove', alMover, { passive: true });

    let marco = 0;
    const medir = () => {
      marco = 0;
      const max = raiz.scrollHeight - window.innerHeight;
      raiz.style.setProperty('--progreso', String(max > 0 ? acotar(window.scrollY / max) : 0));
      raiz.toggleAttribute('data-desplazado', window.scrollY > 8);
      if (reducido) return;
      document.querySelectorAll('[data-desplaza]').forEach((el) => {
        const r = el.getBoundingClientRect();
        const p =
          el.dataset.desplaza === 'salida'
            ? acotar(-r.top / Math.max(1, r.height))
            : acotar((window.innerHeight * 0.85 - r.top) / Math.max(1, r.height * 0.9));
        el.style.setProperty('--p', p.toFixed(3));
      });
    };
    const alDesplazar = () => {
      if (!marco) marco = requestAnimationFrame(medir);
    };
    window.addEventListener('scroll', alDesplazar, { passive: true });
    window.addEventListener('resize', alDesplazar, { passive: true });
    // La primera medida va en un fotograma, no durante la hidratación: leer
    // posiciones ahí obligaba a recalcular el estilo de toda la página (§5.9).
    alDesplazar();

    if (reducido) {
      return () => {
        document.removeEventListener('pointermove', alMover);
        window.removeEventListener('scroll', alDesplazar);
        window.removeEventListener('resize', alDesplazar);
        cancelAnimationFrame(marco);
      };
    }

    // Pausa lo que sale de pantalla: aurora, anillos y órbitas no gastan
    // fotogramas mientras nadie los ve.
    const pausa = new IntersectionObserver((entradas) =>
      entradas.forEach((en) => en.target.toggleAttribute('data-fuera', !en.isIntersecting))
    );
    document.querySelectorAll('[data-pausa]').forEach((el) => pausa.observe(el));
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('luz-visible');
            io.unobserve(en.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    const observar = () => {
      document
        .querySelectorAll('main section h2:not([data-revela]), main .luz-tarjeta:not([data-revela])')
        .forEach((el) => {
          el.setAttribute('data-revela', '');
          // Lo que ya está a la vista no se oculta para volver a entrar.
          if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('luz-visible');
          if (el.classList.contains('luz-tarjeta') && el.parentElement) {
            const hermanas = [...el.parentElement.children];
            el.style.setProperty('--i', String(hermanas.indexOf(el) % 4));
          }
        });
      document.querySelectorAll('[data-revela]:not(.luz-visible)').forEach((el) => io.observe(el));
    };
    // Las demos vivas cambian el DOM cada segundo: se agrupa en un fotograma.
    let pendiente = 0;
    const mo = new MutationObserver(() => {
      if (!pendiente)
        pendiente = requestAnimationFrame(() => {
          pendiente = 0;
          observar();
        });
    });
    // El revelado se monta cuando el navegador queda libre, fuera de la
    // hidratación: marcar la página entera ahí era la tarea más larga (§5.9).
    const ocioso = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 200));
    const cancelarOcioso = window.cancelIdleCallback ?? clearTimeout;
    const espera = ocioso(
      () => {
        observar();
        raiz.setAttribute('data-luz', '');
        const principal = document.querySelector('main');
        if (principal) mo.observe(principal, { childList: true, subtree: true });
      },
      { timeout: 2000 }
    );

    return () => {
      document.removeEventListener('pointermove', alMover);
      window.removeEventListener('scroll', alDesplazar);
      window.removeEventListener('resize', alDesplazar);
      cancelAnimationFrame(marco);
      cancelarOcioso(espera);
      io.disconnect();
      pausa.disconnect();
      mo.disconnect();
      cancelAnimationFrame(pendiente);
      raiz.removeAttribute('data-luz');
    };
  }, [pathname]);

  return null;
};

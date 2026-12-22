import { useEffect, useRef } from 'react';
import { enCaptura } from './modos';

/**
 * El Campo · patrón generativo (propuesta 3.0, §3.11)
 *
 * Pistas de placa calculadas sobre una retícula de 24 px, solo a 0°, 45° y
 * 90°, con nodos en los extremos. Por ellas viajan pulsos de corriente. El
 * puntero es una sonda: enciende las pistas cercanas, y un clic manda un pulso
 * desde la pista más próxima.
 *
 * Es código que sale de la geometría de la marca (La Vía y El Núcleo), no una
 * imagen: así se nota, de la buena forma, que la página la hizo una empresa
 * que programa.
 *
 * Normas que cumple:
 *   · Colores de los roles (--ay-borde, --ay-acento, --ay-materia), leídos del
 *     tema actual y releídos al cambiarlo. Ningún literal.
 *   · Semilla fija: la misma página dibuja siempre el mismo campo.
 *   · Fuera de pantalla se detiene (IntersectionObserver).
 *   · prefers-reduced-motion o modo captura: se dibuja una vez, sin pulsos.
 *   · Decorativo para el lector de pantalla; la descripción va en `alt`.
 */

const CELDA = 24;
const DIRS = [
  [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1],
];
const MAX_PULSOS = 24;
const RADIO_SONDA = 160;

/** Generador pseudoaleatorio con semilla (mulberry32). */
function azar(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pistas sin cruzarse: cada celda ocupada se marca. */
function trazarPistas(ancho, alto, semilla) {
  const r = azar(semilla);
  const cols = Math.ceil(ancho / CELDA) + 1;
  const filas = Math.ceil(alto / CELDA) + 1;
  const ocupada = new Set();
  const clave = (c, f) => `${c},${f}`;
  const objetivo = Math.max(60, Math.min(140, Math.round((cols * filas) / 22)));
  const pistas = [];

  for (let intento = 0; intento < objetivo * 6 && pistas.length < objetivo; intento++) {
    let c = Math.floor(r() * cols);
    let f = Math.floor(r() * filas);
    if (ocupada.has(clave(c, f))) continue;
    let dir = Math.floor(r() * 4) * 2; // arranca en horizontal o vertical
    const puntos = [[c, f]];
    const celdas = [clave(c, f)];
    const largo = 4 + Math.floor(r() * 15);
    let tramo = 0;

    for (let paso = 0; paso < largo; paso++) {
      // Codo a 45°: nunca giros de más de 45° a la vez (pista de placa).
      if (tramo > 2 && r() < 0.28) {
        dir = (dir + (r() < 0.5 ? 1 : 7)) % 8;
        tramo = 0;
      }
      const [dc, df] = DIRS[dir];
      const nc = c + dc;
      const nf = f + df;
      if (nc < 0 || nf < 0 || nc >= cols || nf >= filas || ocupada.has(clave(nc, nf))) break;
      c = nc;
      f = nf;
      celdas.push(clave(c, f));
      const ultimo = puntos[puntos.length - 1];
      const previo = puntos[puntos.length - 2];
      // Une puntos colineales para que la pista tenga solo sus codos.
      if (previo && Math.sign(ultimo[0] - previo[0]) === dc && Math.sign(ultimo[1] - previo[1]) === df) {
        puntos[puntos.length - 1] = [c, f];
      } else {
        puntos.push([c, f]);
      }
      tramo++;
    }
    if (celdas.length < 4) continue;
    celdas.forEach((k) => ocupada.add(k));

    const pts = puntos.map(([pc, pf]) => [pc * CELDA, pf * CELDA]);
    const segmentos = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      segmentos.push(l);
      total += l;
    }
    pistas.push({ pts, segmentos, total, cobre: r() < 1 / 9, brillo: 0 });
  }
  return pistas;
}

/** Punto a una distancia `d` del inicio de la pista. */
function puntoEn(pista, d) {
  let resto = d;
  for (let i = 0; i < pista.segmentos.length; i++) {
    const l = pista.segmentos[i];
    if (resto <= l) {
      const t = resto / l;
      const [x0, y0] = pista.pts[i];
      const [x1, y1] = pista.pts[i + 1];
      return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
    }
    resto -= l;
  }
  return pista.pts[pista.pts.length - 1];
}

/** Distancia del puntero a la pista (al vértice más cercano basta). */
function distancia(pista, x, y) {
  let min = Infinity;
  for (const [px, py] of pista.pts) min = Math.min(min, Math.hypot(px - x, py - y));
  return min;
}

const leerColores = () => {
  const s = getComputedStyle(document.documentElement);
  const v = (n) => s.getPropertyValue(n).trim();
  return { borde: v('--ay-borde-fuerte'), acento: v('--ay-acento'), materia: v('--ay-materia') };
};

export const CampoCorriente = ({ semilla = 2026, className = '', alt }) => {
  const lienzo = useRef(null);

  useEffect(() => {
    const canvas = lienzo.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const quieto =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || enCaptura();

    let pistas = [];
    let pulsos = [];
    let colores = leerColores();
    let ancho = 0;
    let alto = 0;
    let sonda = null;
    let visible = true;
    let cuadro = 0;
    let ultimo = performance.now();
    let proximoPulso = 0;

    const dimensionar = () => {
      const caja = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ancho = caja.width;
      alto = caja.height;
      canvas.width = Math.round(ancho * dpr);
      canvas.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pistas = trazarPistas(ancho, alto, semilla);
      pulsos = [];
      if (quieto) {
        // Fotograma de referencia: algunas pistas encendidas, sin movimiento.
        pistas.forEach((p, i) => {
          p.brillo = i % 5 === 0 ? 1 : 0;
        });
      }
      pintar();
    };

    const lanzarPulso = (pista) => {
      if (pulsos.length >= MAX_PULSOS || !pista) return;
      pulsos.push({ pista, d: 0, v: 90 + Math.random() * 70 });
    };

    const pintar = () => {
      ctx.clearRect(0, 0, ancho, alto);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (const p of pistas) {
        const color = p.cobre ? colores.materia : colores.acento;
        // Pista apagada
        ctx.globalAlpha = 0.55;
        ctx.strokeStyle = colores.borde;
        ctx.lineWidth = 1;
        ctx.beginPath();
        p.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
        // Encendida por la sonda o por un pulso
        if (p.brillo > 0.02) {
          ctx.globalAlpha = p.brillo * 0.9;
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.5;
          ctx.shadowColor = color;
          ctx.shadowBlur = 8;
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
        // Nodos en los extremos (El Núcleo a escala de pista)
        ctx.globalAlpha = 0.35 + p.brillo * 0.65;
        ctx.fillStyle = p.brillo > 0.02 ? color : colores.borde;
        for (const [x, y] of [p.pts[0], p.pts[p.pts.length - 1]]) {
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Pulsos: un tramo luminoso de 48 px que recorre la pista
      for (const u of pulsos) {
        const color = u.pista.cobre ? colores.materia : colores.acento;
        const cabeza = puntoEn(u.pista, u.d);
        const cola = puntoEn(u.pista, Math.max(0, u.d - 48));
        const grad = ctx.createLinearGradient(cola[0], cola[1], cabeza[0], cabeza[1]);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, color);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.5;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        // Recorre los vértices intermedios para que el pulso doble los codos.
        const pasos = 6;
        for (let k = 0; k <= pasos; k++) {
          const [x, y] = puntoEn(u.pista, Math.max(0, u.d - 48 + (48 * k) / pasos));
          if (k) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(cabeza[0], cabeza[1], 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;
    };

    const tic = (ahora) => {
      const dt = Math.min(0.05, (ahora - ultimo) / 1000);
      ultimo = ahora;

      // Pulsos ambientales: uno cada ~0.7 s (movimiento ambiental, §3.13)
      if (ahora > proximoPulso) {
        lanzarPulso(pistas[Math.floor(Math.random() * pistas.length)]);
        proximoPulso = ahora + 500 + Math.random() * 600;
      }

      for (const p of pistas) {
        const cerca = sonda ? 1 - Math.min(1, distancia(p, sonda.x, sonda.y) / RADIO_SONDA) : 0;
        const meta = Math.max(cerca, p.encendida ?? 0);
        // Respuesta < 80 ms al subir, apagado lento al bajar
        p.brillo += (meta - p.brillo) * (meta > p.brillo ? 0.6 : dt * 2.2);
        if (p.encendida) p.encendida = Math.max(0, p.encendida - dt * 1.4);
      }

      pulsos = pulsos.filter((u) => {
        u.d += u.v * dt;
        if (u.d - 48 > u.pista.total) {
          u.pista.encendida = 0.6;
          return false;
        }
        return true;
      });

      pintar();
      if (visible) cuadro = requestAnimationFrame(tic);
    };

    const alMover = (e) => {
      const caja = canvas.getBoundingClientRect();
      sonda = { x: e.clientX - caja.left, y: e.clientY - caja.top };
    };
    const alSalir = () => {
      sonda = null;
    };
    const alClic = (e) => {
      const caja = canvas.getBoundingClientRect();
      const x = e.clientX - caja.left;
      const y = e.clientY - caja.top;
      const cercanas = [...pistas]
        .sort((a, b) => distancia(a, x, y) - distancia(b, x, y))
        .slice(0, 4);
      cercanas.forEach(lanzarPulso);
    };

    dimensionar();
    const ro = new ResizeObserver(dimensionar);
    ro.observe(canvas);

    // El tema cambia los roles: se releen los colores y se repinta.
    const mo = new MutationObserver(() => {
      colores = leerColores();
      pintar();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

    let io;
    let espera;
    if (!quieto) {
      const zona = canvas.parentElement;
      zona.addEventListener('pointermove', alMover);
      zona.addEventListener('pointerleave', alSalir);
      zona.addEventListener('click', alClic);
      io = new IntersectionObserver(([entrada]) => {
        visible = entrada.isIntersecting;
        cancelAnimationFrame(cuadro);
        if (visible) {
          ultimo = performance.now();
          cuadro = requestAnimationFrame(tic);
        }
      });
      // Arranca después de la carga: el primer fotograma ya está pintado y
      // así la animación no compite con la hidratación (TBT en móvil).
      espera = setTimeout(() => io.observe(canvas), 1500);
    }

    return () => {
      clearTimeout(espera);
      cancelAnimationFrame(cuadro);
      ro.disconnect();
      mo.disconnect();
      io?.disconnect();
      const zona = canvas.parentElement;
      zona?.removeEventListener('pointermove', alMover);
      zona?.removeEventListener('pointerleave', alSalir);
      zona?.removeEventListener('click', alClic);
    };
  }, [semilla]);

  return (
    <canvas
      ref={lienzo}
      className={className}
      role="img"
      aria-label={alt}
    />
  );
};

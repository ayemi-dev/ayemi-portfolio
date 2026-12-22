import { useEffect, useSyncExternalStore } from 'react';
import i18n from '../i18n';

/**
 * Modos de la portada viva · propuesta 3.0
 *
 * MODO PLANOS (§5.8). La página dibuja su propio plano: retícula, registro de
 * cada bloque, norma que lo justifica y quién lo decidió. Vive en el atributo
 * `data-planos` de <html>, para que el CSS lo resuelva sin volver a pintar
 * React. Se apaga por defecto y no se guarda entre visitas.
 *
 * MODO CAPTURA (§6.4). `?captura=<seccion>&formato=<4x5|9x16|1x1|og>` deja
 * solo esa sección, sin cabecera, pie ni avisos, y congela el movimiento en
 * su fotograma de referencia. Lo usa publicidadAyemi/capturar_landing.py.
 */

// ── Modo planos ────────────────────────────────────────────────────────────

const avisos = new Set();
const leerPlanos = () =>
  typeof document !== 'undefined' && document.documentElement.hasAttribute('data-planos');

export function conmutarPlanos(valor) {
  const raiz = document.documentElement;
  const activo = valor ?? !raiz.hasAttribute('data-planos');
  if (activo) raiz.setAttribute('data-planos', '');
  else raiz.removeAttribute('data-planos');
  avisos.forEach((aviso) => aviso());
}

export const usePlanos = () =>
  useSyncExternalStore(
    (aviso) => {
      avisos.add(aviso);
      return () => avisos.delete(aviso);
    },
    leerPlanos,
    () => false
  );

// ── Modo captura ───────────────────────────────────────────────────────────

export const FORMATOS = {
  '4x5': { ancho: 540, alto: 675, escala: 2 },
  '9x16': { ancho: 540, alto: 960, escala: 2 },
  '1x1': { ancho: 540, alto: 540, escala: 2 },
  og: { ancho: 1200, alto: 630, escala: 1 },
};

let capturaLeida;
const leerCaptura = () => {
  if (capturaLeida !== undefined) return capturaLeida;
  const p = new URLSearchParams(window.location.search);
  const seccion = p.get('captura');
  const formato = FORMATOS[p.get('formato')] ? p.get('formato') : '4x5';
  capturaLeida = seccion ? { seccion, formato } : null;
  return capturaLeida;
};
const sinCambios = () => () => {};

/**
 * `{ seccion, formato }` si la URL pide una captura, o null. En el servidor y
 * en la primera hidratación vale null, así que el HTML prerenderizado y la
 * hidratación coinciden; después React repinta con el valor de la URL.
 */
export function useCaptura() {
  const captura = useSyncExternalStore(sinCambios, leerCaptura, () => null);
  useEffect(() => {
    if (!captura) return;
    document.documentElement.setAttribute('data-captura', captura.formato);
    // La fábrica pide el idioma en la URL: `&lng=en`.
    const lng = new URLSearchParams(window.location.search).get('lng');
    if (lng === 'en' || lng === 'es') i18n.changeLanguage(lng);
  }, [captura]);
  return captura;
}

/** true en modo captura: el movimiento se congela en su fotograma de referencia. */
export const enCaptura = () =>
  typeof window !== 'undefined' && Boolean(window.location) && Boolean(leerCaptura());

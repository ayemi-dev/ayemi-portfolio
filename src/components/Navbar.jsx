import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Logotipo } from './marca/Logotipo';
import { IconoCerrar, IconoMenu } from './marca/Iconos';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';
import { useSeccionActiva } from '../hooks/useSeccionActiva';
import { NAVEGACION, SECCIONES, destinoDe } from '../config/secciones';
import { conmutarPlanos, usePlanos } from '../viva/modos';

/**
 * Cabecera
 * Manual de Identidad Corporativa Ayemi · Edición 2.2
 *
 * §2.4 · Versión principal del logotipo. La tinta y el acento los resuelve el
 * rol del logotipo, que cambia con el tema (§2.12).
 *
 * NORMA (§2.15, n.º 6). Sin sombras, biseles, 3D ni resplandor EN EL LOGOTIPO.
 * La 4.0 da cristal a la cabecera, pero el logotipo sigue plano.
 *
 * NORMA (§2.10). Área de protección de 4 X. Con el logotipo a 26 px de altura
 * de caja, X mide 4.58 px y la reserva son 18.3 px: el relleno del contenedor
 * y la altura de la barra la superan.
 *
 * NORMA (§5.3). Área mínima de toque 44 × 44 px en todo control.
 * NORMA (§5.4). El anillo de foco no se elimina.
 */

export const Navbar = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const seccionActiva = useSeccionActiva(SECCIONES);
  const botonCerrar = useRef(null);
  /* Propuesta 3.0, §5.8 · Modo planos: la página enseña sus costuras. */
  const planos = usePlanos();

  /* Fuera de inicio no hay secciones que observar, así que ningún enlace se
     marca como actual: señalar «Servicios» desde la ficha de una pieza sería
     información falsa. */
  const enInicio = pathname === '/';

  /* §5.5 · Navegación real por teclado: Escape cierra el menú y el foco entra
     en él al abrirse. Además se bloquea el scroll de fondo. */
  useEffect(() => {
    if (!menuAbierto) return;

    const alPulsar = (evento) => {
      if (evento.key === 'Escape') setMenuAbierto(false);
    };

    document.addEventListener('keydown', alPulsar);
    document.body.style.overflow = 'hidden';
    botonCerrar.current?.focus();

    return () => {
      document.removeEventListener('keydown', alPulsar);
      document.body.style.overflow = '';
    };
  }, [menuAbierto]);

  /* Un ancla y una ruta no se enlazan igual ni se marcan igual como actuales.
     El ancla lleva la barra delante para que funcione también desde otra ruta;
     la ruta se compara contra la URL, así que «Proyectos» queda señalado tanto
     en /proyectos como en cualquier demo, y por `rutas` en cualquier caso o
     ficha de /casos. */
  const coincide = (ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`);
  const enlaces = NAVEGACION.map((entrada) => ({
    id: entrada.id,
    texto: t(`nav.${entrada.id}`),
    destino: destinoDe(entrada),
    activo:
      entrada.tipo === 'ruta'
        ? coincide(entrada.destino) || Boolean(entrada.rutas?.some(coincide))
        : (enInicio && entrada.secciones.includes(seccionActiva)) ||
          Boolean(entrada.rutas?.some(coincide)),
  }));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      {/* Propuesta 4.0 · Cabecera flotante de cristal (§5.9). Se afirma al
          bajar (data-desplazado) y lleva el hilo de avance de lectura. */}
      <div className="luz-avance" aria-hidden="true" />
      <div className="luz-cabecera luz-cristal mx-auto flex h-14 max-w-2xl items-center justify-between gap-6 rounded-completo pl-5 pr-2">
        {/* ── Logotipo ─────────────────────────────────────────────────────── */}
        <Link
          to="/"
          className="inline-flex shrink-0 items-center rounded-sm transition-opacity duration-rapida ease-estandar hover:opacity-80"
          aria-label={t('controles.inicio')}
        >
          <Logotipo tamano={26} />
        </Link>

        {/* ── Navegación en escritorio ─────────────────────────────────────── */}
        <nav
          className="hidden flex-1 justify-center lg:flex"
          aria-label={t('controles.navegacion')}
        >
          <ul className="flex items-center gap-1">
            {enlaces.map(({ id, texto, destino, activo }) => (
              <li key={id}>
                <Link
                  to={destino}
                  aria-current={activo ? 'page' : undefined}
                  className={[
                    'luz-enlace mx-3 py-1 text-cuerpo-s',
                    activo ? 'text-texto' : 'text-texto-suave hover:text-texto',
                  ].join(' ')}
                >
                  {texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Controles ────────────────────────────────────────────────────── */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => conmutarPlanos()}
            aria-pressed={planos}
            aria-label={planos ? t('viva.planos.desactivar') : t('viva.planos.activar')}
            title={t('viva.planos.conmutar')}
            className={`ay-toque inline-flex h-10 w-10 items-center justify-center rounded-completo border transition-colors duration-rapida ease-estandar ${
              planos
                ? 'border-acento bg-transparent text-acento'
                : 'border-transparent bg-transparent text-texto-suave hover:border-borde-fuerte hover:text-texto'
            }`}
          >
            <span className="viva-planos-icono" aria-hidden="true" />
          </button>
          <LanguageToggle />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuAbierto(true)}
            className="ay-toque inline-flex h-10 w-10 items-center justify-center rounded-completo border border-transparent text-texto-suave transition-colors duration-rapida ease-estandar hover:border-borde-fuerte hover:text-texto lg:hidden"
            aria-label={t('controles.abrirMenu')}
            aria-expanded={menuAbierto}
          >
            <IconoMenu tamano={20} />
          </button>
        </div>
      </div>

      {/* ══ Menú móvil ═════════════════════════════════════════════════════ */}
      {menuAbierto && (
        <div className="fixed inset-0 z-50 flex items-end lg:hidden">
          {/* §2.14, recurso 2 · Velo de Grafito 950. */}
          <button
            type="button"
            className="absolute inset-0 cursor-default bg-grafito-950/70 backdrop-blur-sm"
            onClick={() => setMenuAbierto(false)}
            aria-label={t('controles.cerrar')}
          />

          {/* §5.2 · Panel grande: radio 16 px, relleno 24 px. */}
          <nav
            className="ay-anim-hoja-sube relative w-full rounded-t-xl border-t border-borde bg-superficie-elevada p-6"
            aria-label={t('controles.navegacion')}
          >
            <div className="flex items-center justify-between">
              <span className="ay-etiqueta">{t('controles.navegacion')}</span>
              <button
                ref={botonCerrar}
                type="button"
                onClick={() => setMenuAbierto(false)}
                className="ay-toque inline-flex h-10 w-10 items-center justify-center rounded-md border border-borde text-texto-suave transition-colors duration-rapida ease-estandar hover:border-borde-fuerte hover:text-texto"
                aria-label={t('controles.cerrar')}
              >
                <IconoCerrar tamano={20} />
              </button>
            </div>

            <ul className="mt-6 flex flex-col">
              {enlaces.map(({ id, texto, destino, activo }) => (
                <li key={id} className="border-t border-borde">
                  <Link
                    to={destino}
                    onClick={() => setMenuAbierto(false)}
                    aria-current={activo ? 'page' : undefined}
                    className={[
                      'flex items-center justify-between py-4 text-titulo-4',
                      'transition-colors duration-rapida ease-estandar',
                      activo ? 'text-acento' : 'text-texto',
                    ].join(' ')}
                  >
                    {texto}
                    {/* §5.5 · El estado no depende solo del color. */}
                    {activo && (
                      <span
                        className="font-mono text-etiqueta"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
};

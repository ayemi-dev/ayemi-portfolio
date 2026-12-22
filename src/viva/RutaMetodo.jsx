import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Cómo trabajamos · la ruta del método (propuesta 3.0)
 *
 * Sustituye a tres secciones que decían lo mismo (Método, los cuatro valores
 * y Entrega con llaves; ver la auditoría). Cuatro paradas en una columna; a
 * la derecha, una ilustración monolineal (§3.12) que cambia con la parada
 * que se está leyendo. No es una pantalla falsa: se rotula «Ilustración».
 *
 * La parada activa la marca el desplazamiento (IntersectionObserver); con
 * teclado, el foco. Cada parada deja escrito qué produce, en mono (§3.8).
 */

const Ilustracion = ({ paso, t }) => {
  const mapa = t('viva.ruta.mapa');
  const rango = t('viva.ruta.rango');
  const pruebas = t('viva.ruta.pruebas');
  const llaves = t('viva.ruta.llaves');

  return (
    <svg viewBox="0 0 360 280" className="viva-ilustracion h-auto w-full" aria-hidden="true">
      {paso === 0 && (
        <g className="viva-fade">
          {/* Mapa del proceso: cuatro nodos y quién pasa qué a quién. */}
          {[
            [60, 60], [300, 60], [300, 220], [60, 220],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="8" className={i === 3 ? 'viva-il-materia' : 'viva-il-nodo'} />
              <text x={x} y={y + (y < 140 ? -20 : 32)} textAnchor="middle" className="viva-il-texto">
                {mapa[i]}
              </text>
            </g>
          ))}
          <path d="M 68 60 L 292 60 M 300 68 L 300 212 M 292 220 L 68 220" className="viva-il-traza" />
          <path d="M 66 214 L 180 140 L 294 66" className="viva-il-traza viva-il-discontinua" />
          <path d="M 173 133 L 187 147 M 187 133 L 173 147" className="viva-il-traza viva-il-discontinua" />
        </g>
      )}
      {paso === 1 && (
        <g className="viva-fade">
          {/* Estimación con rango: nunca una cifra suelta. */}
          <line x1="40" y1="140" x2="320" y2="140" className="viva-il-base" />
          <line x1="110" y1="140" x2="250" y2="140" className="viva-il-rango" />
          <circle cx="110" cy="140" r="8" className="viva-il-nodo" />
          <circle cx="250" cy="140" r="8" className="viva-il-nodo" />
          <text x="110" y="176" textAnchor="middle" className="viva-il-texto">{rango.min}</text>
          <text x="250" y="176" textAnchor="middle" className="viva-il-texto">{rango.max}</text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <line x1={140 + i * 40} y1="132" x2={140 + i * 40} y2="92" className="viva-il-traza" />
              <rect x={128 + i * 40} y="72" width="24" height="20" rx="4" className="viva-il-hoja" />
            </g>
          ))}
          <text x="180" y="228" textAnchor="middle" className="viva-il-texto">{rango.supuestos}</text>
        </g>
      )}
      {paso === 2 && (
        <g className="viva-fade">
          {/* Construir a la vista: cada entrega pasa por tres comprobaciones. */}
          {[0, 1, 2, 3].map((fila) => (
            <g key={fila} transform={`translate(0 ${50 + fila * 52})`}>
              <circle cx="44" cy="0" r="7" className="viva-il-nodo" />
              {fila < 3 && <line x1="44" y1="8" x2="44" y2="44" className="viva-il-traza" />}
              {pruebas.map((p, i) => (
                <g key={p} transform={`translate(${76 + i * 94} -12)`}>
                  <rect width="88" height="24" rx="12" className={fila < 3 ? 'viva-il-ok' : 'viva-il-pendiente'} />
                  {/* La marca se dibuja: «✓» no está en JetBrains Mono. */}
                  {fila < 3 && <path d="M 8 12 L 10.5 14.5 L 15 9" className="viva-il-marca" />}
                  <text x={fila < 3 ? 51 : 44} y="16" textAnchor="middle" className="viva-il-texto-chico">
                    {p}
                  </text>
                </g>
              ))}
            </g>
          ))}
        </g>
      )}
      {paso === 3 && (
        <g className="viva-fade">
          {/* Entregar con llaves: la llave en Cobre, la salida del circuito. */}
          <circle cx="96" cy="140" r="36" className="viva-il-llave" />
          <circle cx="96" cy="140" r="12" className="viva-il-llave-hueco" />
          <path d="M 132 140 L 300 140 M 260 140 L 260 168 M 288 140 L 288 160" className="viva-il-llave-tallo" />
          {llaves.map((l, i) => (
            <g key={l}>
              <path d={`M 170 ${39 + i * 20} L 173 ${42 + i * 20} L 178 ${36 + i * 20}`} className="viva-il-marca" />
              <text x="184" y={44 + i * 20} className="viva-il-texto">{l}</text>
            </g>
          ))}
          <text x="170" y="224" className="viva-il-materia-texto">{t('viva.ruta.aTuNombre')}</text>
        </g>
      )}
    </svg>
  );
};

export const RutaMetodo = () => {
  const { t } = useTranslation();
  const pasos = t('viva.ruta.pasos');
  const [activo, setActivo] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setActivo(Number(e.target.dataset.paso));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="como-trabajamos"
      data-registro="expresivo"
      data-plano={t('viva.planos.notas.ruta')}
      className="scroll-mt-16"
      style={{ paddingBlock: 'var(--ay-esp-24)' }}
      aria-labelledby="como-trabajamos-titulo"
    >
      <div className="mx-auto max-w-2xl" style={{ paddingInline: 'var(--ay-margen)' }}>
        <header className="max-w-lectura" data-nodo>
          <p className="font-mono text-etiqueta uppercase text-acento">{t('viva.ruta.etiqueta')}</p>
          <h2 id="como-trabajamos-titulo" className="mt-4 text-titulo-1 md:text-display-xl">
            <span className="luz-texto-plata">{t('viva.ruta.titulo')}</span>
            <span className="luz-texto-luz">{t('viva.ruta.acento')}</span>
            {t('viva.ruta.tituloDespues')}
          </h2>
          <p className="viva-entradilla mt-6 text-cuerpo-l text-texto-suave">{t('viva.ruta.entradilla')}</p>
        </header>

        <div className="viva-rejilla-captura mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Propuesta 4.0 · el riel de luz se llena hasta el paso en curso. */}
          <ol
            className="viva-pasos relative flex flex-col gap-6 pl-8 lg:col-span-6"
            style={{ '--avance': (activo + 1) / pasos.length }}
          >
            <span className="luz-riel" aria-hidden="true" />
            {pasos.map((paso, i) => (
              <li
                key={paso.titulo}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-paso={i}
                tabIndex={0}
                onFocus={() => setActivo(i)}
                onMouseEnter={() => setActivo(i)}
                data-foco=""
                data-encendida={activo === i ? '' : undefined}
                className="viva-paso luz-tarjeta p-6 sm:p-8"
              >
                <p className="luz-numero text-titulo-1" aria-hidden="true">0{i + 1}</p>
                <h3 className="mt-2 text-titulo-3">{paso.titulo}</h3>
                <p data-captura-oculto="" className="mt-2 text-cuerpo text-texto-suave">{paso.texto}</p>
                <p className={`mt-4 border-t border-borde pt-4 font-mono text-micro ${i === 3 ? 'text-materia' : 'text-texto-suave'}`}>
                  {paso.deja}
                </p>
              </li>
            ))}
          </ol>
          <div className="hidden lg:col-span-6 lg:block">
            <figure className="luz-tarjeta sticky top-24 p-8" data-foco="">
              <Ilustracion paso={activo} t={t} />
              <figcaption className="mt-4 font-mono text-micro text-texto-tenue">
                {t('viva.ruta.ilustrativo')} 0{activo + 1} · {pasos[activo].deja}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PLACAS } from '../config/placas';
import { RUTA_PCB } from '../config/secciones';
import { IconoFlechaDerecha } from '../components/marca/Iconos';
import { LINEAS } from './enrutar';
import { ICONO_LINEA } from './lineasIconos';
import { enCaptura } from './modos';

/**
 * Qué construimos · banco de pruebas (propuesta 3.0, §5.7)
 *
 * Cuatro líneas en pestañas (patrón ARIA tabs, flechas para moverse). Cada
 * una se demuestra funcionando:
 *   Plataformas ..... un panel con cifras que se actualizan
 *   Automatización .. un registro de ejecuciones con la hora real
 *   Integraciones ... pedidos que viajan de la tienda a facturación
 *   Hardware ........ las placas del Laboratorio: renders reales y sus cifras
 *
 * Las tres primeras usan datos de ejemplo y lo dicen (§1.10, regla 4). Las
 * placas son reales: componentes, vías y ERC/DRC salen de config/placas.js.
 */

const quieto = () =>
  typeof window === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  enCaptura();

/** Llama a `fn` cada `ms` mientras el componente vive, salvo movimiento reducido. */
function useCada(ms, fn) {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  useEffect(() => {
    if (quieto()) return undefined;
    const id = setInterval(() => ref.current(), ms);
    return () => clearInterval(id);
  }, [ms]);
}

const DemoPanel = ({ t }) => {
  const [datos, setDatos] = useState({ piezas: 1284, pedidos: 37, bajo: 3, hace: 0 });
  useCada(1000, () =>
    setDatos((d) => {
      const nuevo = d.hace >= 4;
      return {
        piezas: nuevo ? d.piezas - Math.floor(Math.random() * 4) : d.piezas,
        pedidos: nuevo ? d.pedidos + (Math.random() < 0.6 ? 1 : 0) : d.pedidos,
        bajo: d.bajo,
        hace: nuevo ? 0 : d.hace + 1,
      };
    })
  );
  const barras = [62, 80, 45, 90, 70, 55, 84];
  return (
    <div className="viva-demo">
      <div className="flex items-center justify-between">
        <p className="text-titulo-4">{t('viva.banco.panel.titulo')}</p>
        <p data-captura-oculto="" className="font-mono text-micro text-texto-suave">
          {t('viva.banco.panel.actualizado', { s: datos.hace })}
        </p>
      </div>
      <dl className="mt-6 grid grid-cols-3 gap-4">
        {[
          ['piezas', datos.piezas.toLocaleString('es-MX'), 'text-texto'],
          ['pedidos', datos.pedidos, 'text-acento'],
          ['bajo', datos.bajo, 'text-atencion'],
        ].map(([k, v, c]) => (
          <div key={k} className="rounded-lg border border-borde bg-lienzo p-4">
            <dt className="text-micro text-texto-suave">{t(`viva.banco.panel.${k}`)}</dt>
            <dd className={`mt-1 font-mono text-titulo-2 ${c}`}>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="viva-panel-barras mt-6 flex h-28 items-end gap-2" aria-hidden="true">
        {barras.map((b, i) => (
          <span
            key={i}
            className={`viva-barra flex-1 rounded-sm ${i === barras.length - 1 ? 'bg-acento' : 'bg-borde-fuerte'}`}
            style={{ height: `${b}%` }}
          />
        ))}
      </div>
    </div>
  );
};

const hora = (d) =>
  d.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

const DemoRegistro = ({ t }) => {
  const tareas = t('viva.banco.registro.tareas');
  const [filas, setFilas] = useState(() => {
    const ahora = Date.now();
    return [3, 2, 1, 0].map((i) => ({ id: i, t: new Date(ahora - (4 - i) * 9000), tarea: i % tareas.length }));
  });
  useCada(2400, () =>
    setFilas((f) => {
      const id = f[f.length - 1].id + 1;
      return [...f.slice(-5), { id, t: new Date(), tarea: id % tareas.length }];
    })
  );
  return (
    <div className="viva-demo">
      <p className="text-titulo-4">{t('viva.banco.registro.titulo')}</p>
      <ul className="mt-6 flex flex-col gap-2 font-mono text-cuerpo-s" aria-live="off">
        {filas.map((f) => (
          <li key={f.id} className="viva-fila flex items-center gap-4 rounded-md border border-borde bg-lienzo px-4 py-2">
            <span className="text-texto-suave">{hora(f.t)}</span>
            <span className="flex-1 truncate">{tareas[f.tarea]}</span>
            <span className="text-exito">✓ {t('viva.banco.registro.ok')}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const DemoIntegracion = ({ t }) => {
  const [n, setN] = useState(412);
  useCada(1400, () => setN((x) => x + 1));
  return (
    <div className="viva-demo">
      <svg viewBox="0 0 480 180" className="h-auto w-full" aria-hidden="true">
        <rect x="8" y="50" width="140" height="80" rx="10" className="viva-il-caja" />
        <rect x="332" y="50" width="140" height="80" rx="10" className="viva-il-caja" />
        <text x="78" y="96" textAnchor="middle" className="viva-il-texto">{t('viva.banco.integracion.origen')}</text>
        <text x="402" y="96" textAnchor="middle" className="viva-il-texto">{t('viva.banco.integracion.destino')}</text>
        <path id="viva-via" d="M 148 90 L 200 90 L 228 62 L 252 62 L 280 90 L 332 90" className="viva-il-traza" />
        {!quieto() &&
          [0, 0.47, 0.94].map((retraso) => (
            <circle key={retraso} r="5" className="viva-il-paquete">
              <animateMotion dur="1.4s" repeatCount="indefinite" begin={`${retraso}s`}>
                <mpath href="#viva-via" />
              </animateMotion>
            </circle>
          ))}
      </svg>
      <dl className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-borde bg-lienzo p-4">
          <dt className="text-micro text-texto-suave">{t('viva.banco.integracion.sincronizados')}</dt>
          <dd className="mt-1 font-mono text-titulo-2 text-acento">{n}</dd>
        </div>
        <div className="rounded-lg border border-borde bg-lienzo p-4">
          <dt className="text-micro text-texto-suave">{t('viva.banco.integracion.reintentos')}</dt>
          <dd className="mt-1 font-mono text-titulo-2">2</dd>
        </div>
      </dl>
    </div>
  );
};

const NOMBRE_PLACA = { atmega328p: 'Chispa', esp32: 'Enlace', stm32: 'Impulso' };

const DemoPlaca = ({ t }) => {
  const [placa, setPlaca] = useState(PLACAS[0].slug);
  const [vista, setVista] = useState('perspectiva');
  const p = PLACAS.find((x) => x.slug === placa);
  const [ancho, alto] = p.ficha.dimensiones[vista];
  return (
    <div className="viva-demo">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Placas">
        {PLACAS.map((x) => (
          <button
            key={x.slug}
            type="button"
            aria-pressed={x.slug === placa}
            onClick={() => setPlaca(x.slug)}
            className={`ay-toque rounded-completo border px-3 py-1 text-cuerpo-s transition-colors duration-rapida ease-estandar ${
              x.slug === placa ? 'border-materia text-materia' : 'border-borde text-texto-suave hover:text-texto'
            }`}
          >
            {NOMBRE_PLACA[x.slug]} · <span className="font-mono">{x.micro}</span>
          </button>
        ))}
      </div>
      <figure className="viva-placa relative mt-4">
        <img
          src={p.ficha.imagenes[vista]}
          width={ancho}
          height={alto}
          alt={`${t('viva.banco.placa.render')}: ${NOMBRE_PLACA[p.slug]} por Ayemi, ${p.micro}, ${t(`viva.banco.placa.vistas.${vista}`)}`}
          loading="lazy"
          className="h-auto w-full"
        />
        <figcaption className="absolute left-0 top-0 rounded-md bg-lienzo px-2 py-1 font-mono text-etiqueta uppercase text-materia">
          {t('viva.banco.placa.render')}
        </figcaption>
      </figure>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Vistas">
        {Object.keys(p.ficha.imagenes).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={v === vista}
            onClick={() => setVista(v)}
            className={`ay-toque rounded-md border px-3 py-1 text-micro transition-colors duration-rapida ease-estandar ${
              v === vista ? 'border-acento text-texto' : 'border-borde text-texto-suave hover:text-texto'
            }`}
          >
            {t(`viva.banco.placa.vistas.${v}`)}
          </button>
        ))}
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-4 font-mono">
        <div>
          <dt className="text-micro text-texto-suave">{t('viva.banco.placa.componentes')}</dt>
          <dd className="text-titulo-3 text-materia">{p.ficha.componentes}</dd>
        </div>
        <div>
          <dt className="text-micro text-texto-suave">{t('viva.banco.placa.vias')}</dt>
          <dd className="text-titulo-3 text-materia">{p.ficha.vias}</dd>
        </div>
        <div>
          <dt className="text-micro text-texto-suave">{t('viva.banco.placa.reglas')}</dt>
          <dd className="text-titulo-3 text-exito">0 · 0</dd>
        </div>
      </dl>
      <p className="mt-2 text-micro text-texto-suave">
        {p.ficha.ancho_mm} × {p.ficha.alto_mm} mm · {p.ficha.capas} capas · {t('viva.banco.placa.nota')}
      </p>
    </div>
  );
};

const DEMOS = {
  plataformas: DemoPanel,
  automatizacion: DemoRegistro,
  integraciones: DemoIntegracion,
  hardware: DemoPlaca,
};

export const BancoLineas = () => {
  const { t } = useTranslation();
  const [activa, setActiva] = useState('plataformas');
  const pestanas = useRef({});
  const Demo = DEMOS[activa];

  const alTeclear = (e) => {
    const i = LINEAS.indexOf(activa);
    const destino =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? LINEAS[(i + 1) % LINEAS.length]
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? LINEAS[(i + LINEAS.length - 1) % LINEAS.length]
          : e.key === 'Home'
            ? LINEAS[0]
            : e.key === 'End'
              ? LINEAS[LINEAS.length - 1]
              : null;
    if (!destino) return;
    e.preventDefault();
    setActiva(destino);
    pestanas.current[destino]?.focus();
  };

  return (
    <section
      id="que-construimos"
      data-registro="expresivo"
      data-plano={t('viva.planos.notas.banco')}
      className="scroll-mt-16 bg-lienzo-alterno"
      style={{ paddingBlock: 'var(--ay-esp-24)' }}
      aria-labelledby="que-construimos-titulo"
    >
      <div className="mx-auto max-w-2xl" style={{ paddingInline: 'var(--ay-margen)' }}>
        <header className="max-w-lectura" data-nodo>
          <p className="font-mono text-etiqueta uppercase text-acento">{t('viva.banco.etiqueta')}</p>
          <h2 id="que-construimos-titulo" className="mt-4 text-titulo-1 md:text-display-l">
            {t('viva.banco.titulo')}
            <span className="text-acento">{t('viva.banco.acento')}</span>
            {t('viva.banco.tituloDespues')}
          </h2>
          <p className="viva-entradilla mt-4 text-cuerpo-l text-texto-suave">{t('viva.banco.entradilla')}</p>
        </header>

        <div className="viva-rejilla-captura mt-16 grid gap-8 lg:grid-cols-12">
          <div
            data-captura-oculto=""
            role="tablist"
            aria-label={t('viva.banco.tabs')}
            aria-orientation="vertical"
            className="flex flex-col gap-2 lg:col-span-5"
            onKeyDown={alTeclear}
          >
            {LINEAS.map((linea) => {
              const Icono = ICONO_LINEA[linea];
              const sel = linea === activa;
              return (
                <button
                  key={linea}
                  ref={(el) => {
                    pestanas.current[linea] = el;
                  }}
                  role="tab"
                  id={`linea-${linea}`}
                  aria-selected={sel}
                  aria-controls={`demo-${linea}`}
                  tabIndex={sel ? 0 : -1}
                  type="button"
                  onClick={() => setActiva(linea)}
                  className={`viva-linea group flex gap-4 rounded-xl border p-6 text-left transition-colors duration-media ease-estandar ${
                    sel ? 'border-acento bg-superficie' : 'border-borde hover:border-borde-fuerte'
                  }`}
                >
                  <Icono
                    tamano={32}
                    className={`mt-1 shrink-0 ${linea === 'hardware' ? 'text-materia' : 'text-acento'}`}
                  />
                  <span>
                    <span className="block text-titulo-4">
                      <span className="text-texto-suave">Ayemi </span>
                      {t(`viva.lineas.${linea}.nombre`)}
                    </span>
                    <span className={`mt-1 block text-cuerpo-s text-texto-suave ${sel ? '' : 'line-clamp-2'}`}>
                      {t(`viva.lineas.${linea}.descripcion`)}
                    </span>
                    {sel && (
                      <span className="mt-3 block font-mono text-micro text-texto-suave">
                        {t(`viva.lineas.${linea}.entregables`).join(' · ')}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`demo-${activa}`}
            aria-labelledby={`linea-${activa}`}
            tabIndex={0}
            className="rounded-xl border border-borde bg-superficie p-6 lg:col-span-7"
          >
            <Demo t={t} key={activa} />
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-borde pt-4">
              <p className="font-mono text-micro text-texto-suave">
                {activa === 'hardware' ? t('viva.banco.placa.render') : t('viva.banco.demoEjemplo')}
              </p>
              {activa === 'hardware' && (
                <Link
                  to={RUTA_PCB}
                  className="inline-flex items-center gap-1 text-cuerpo-s font-bold text-acento hover:text-acento-hover"
                >
                  {t('viva.banco.verPcb')} <IconoFlechaDerecha tamano={16} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PLACAS } from '../config/placas';
import { RUTA_PCB } from '../config/secciones';
import { IconoComprobacion, IconoFlechaDerecha } from '../components/marca/Iconos';
import { LINEAS } from './enrutar';
import { ICONO_LINEA } from './lineasIconos';
import { enCaptura } from './modos';

/**
 * Qué construimos · banco de pruebas (propuesta 3.0, §5.7)
 *
 * Propuesta 4.0: las cuatro líneas en una rejilla bento de cristal, todas a
 * la vista (antes eran pestañas). Cada una se demuestra funcionando:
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

const sinCambios = () => () => {};
/** true si puede haber movimiento. En el servidor y al hidratar vale false,
    así el HTML prerenderizado y la primera pintura del cliente coinciden. */
const useMovimiento = () => useSyncExternalStore(sinCambios, () => !quieto(), () => false);
/** true solo en el cliente ya hidratado: la hora real no existe al prerenderizar. */
const useEnCliente = () => useSyncExternalStore(sinCambios, () => true, () => false);

/** Llama a `fn` cada `ms` mientras `activo`, salvo movimiento reducido. */
function useCada(ms, fn, activo) {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  useEffect(() => {
    if (!activo || quieto()) return undefined;
    const id = setInterval(() => ref.current(), ms);
    return () => clearInterval(id);
  }, [ms, activo]);
}

/** true mientras el elemento está en pantalla. Las demos solo se mueven si
    alguien las ve: cuatro relojes a la vez cuestan en móvil. */
function useEnPantalla(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

const DemoPanel = ({ t, activo }) => {
  const [datos, setDatos] = useState({ piezas: 1284, pedidos: 37, bajo: 3, hace: 0 });
  useCada(
    1000,
    () =>
    setDatos((d) => {
      const nuevo = d.hace >= 4;
      return {
        piezas: nuevo ? d.piezas - Math.floor(Math.random() * 4) : d.piezas,
        pedidos: nuevo ? d.pedidos + (Math.random() < 0.6 ? 1 : 0) : d.pedidos,
        bajo: d.bajo,
        hace: nuevo ? 0 : d.hace + 1,
      };
    }),
    activo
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
            <dd className={`mt-1 font-mono text-titulo-3 font-bold sm:text-titulo-2 ${c}`}>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="viva-panel-barras mt-6 flex h-40 items-end gap-2" aria-hidden="true">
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

const DemoRegistro = ({ t, activo }) => {
  const tareas = t('viva.banco.registro.tareas');
  const [filas, setFilas] = useState(() => {
    const ahora = Date.now();
    return [3, 2, 1, 0].map((i) => ({ id: i, t: new Date(ahora - (4 - i) * 9000), tarea: i % tareas.length }));
  });
  const enCliente = useEnCliente();
  useCada(
    2400,
    () =>
      setFilas((f) => {
        const id = f[f.length - 1].id + 1;
        return [...f.slice(-5), { id, t: new Date(), tarea: id % tareas.length }];
      }),
    activo
  );
  return (
    <div className="viva-demo">
      <p className="text-titulo-4">{t('viva.banco.registro.titulo')}</p>
      <ul className="mt-6 flex flex-col gap-2 font-mono text-cuerpo-s" aria-live="off">
        {filas.map((f) => (
          <li key={f.id} className="viva-fila flex items-center gap-4 rounded-md border border-borde bg-lienzo px-4 py-2">
            <span className="text-texto-suave">{enCliente ? hora(f.t) : '--:--:--'}</span>
            <span className="flex-1 truncate">{tareas[f.tarea]}</span>
            <span className="inline-flex items-center gap-1 text-exito">
              <IconoComprobacion tamano={16} /> {t('viva.banco.registro.ok')}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const DemoIntegracion = ({ t, activo }) => {
  const [n, setN] = useState(412);
  const mueve = useMovimiento();
  useCada(1400, () => setN((x) => x + 1), activo);
  return (
    <div className="viva-demo">
      <svg viewBox="0 0 480 180" className="h-auto w-full" aria-hidden="true">
        <rect x="8" y="50" width="140" height="80" rx="10" className="viva-il-caja" />
        <rect x="332" y="50" width="140" height="80" rx="10" className="viva-il-caja" />
        <text x="78" y="96" textAnchor="middle" className="viva-il-texto">{t('viva.banco.integracion.origen')}</text>
        <text x="402" y="96" textAnchor="middle" className="viva-il-texto">{t('viva.banco.integracion.destino')}</text>
        <path id="viva-via" d="M 148 90 L 200 90 L 228 62 L 252 62 L 280 90 L 332 90" className="viva-il-traza" />
        {mueve && activo &&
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
      {/* Los últimos pedidos que cruzaron: cada uno con su factura. */}
      <ul className="mt-4 flex flex-col gap-2 font-mono text-cuerpo-s" aria-live="off">
        {[0, 1, 2].map((k) => (
          <li
            key={n - k}
            className="viva-fila flex items-center justify-between gap-4 rounded-md border border-borde bg-lienzo px-4 py-2"
          >
            <span className="text-texto-suave">
              {t('viva.banco.integracion.pedido')} #{1040 + n - k}
            </span>
            <span className="text-acento">
              {t('viva.banco.integracion.factura')} F-{2200 + n - k}
            </span>
          </li>
        ))}
      </ul>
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
          className="mx-auto h-auto max-h-80 w-auto max-w-full object-contain"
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
          <dd className="text-titulo-3 font-bold text-materia">{p.ficha.componentes}</dd>
        </div>
        <div>
          <dt className="text-micro text-texto-suave">{t('viva.banco.placa.vias')}</dt>
          <dd className="text-titulo-3 font-bold text-materia">{p.ficha.vias}</dd>
        </div>
        <div>
          <dt className="text-micro text-texto-suave">{t('viva.banco.placa.reglas')}</dt>
          <dd className="text-titulo-3 font-bold text-exito">0 · 0</dd>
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

/** Una tarjeta de línea: su demo solo se mueve mientras está en pantalla. */
const TarjetaLinea = ({ linea, t }) => {
  const ref = useRef(null);
  const activo = useEnPantalla(ref);
  const Icono = ICONO_LINEA[linea];
  const Demo = DEMOS[linea];
  const materia = linea === 'hardware';
  return (
    <article
      ref={ref}
      id={`demo-${linea}`}
      data-foco=""
      data-materia={materia ? '' : undefined}
      className="luz-tarjeta flex flex-col p-6 sm:p-8"
      aria-labelledby={`linea-${linea}`}
    >
      <header className="flex items-start gap-4">
        <span className="luz-icono shrink-0" data-materia={materia ? '' : undefined}>
          <Icono tamano={32} className={materia ? 'text-materia' : 'text-acento'} />
        </span>
        <div>
          <h3 id={`linea-${linea}`} className="text-titulo-3">
            <span className="text-texto-suave">Ayemi </span>
            {t(`viva.lineas.${linea}.nombre`)}
          </h3>
          <p className="luz-linea-descripcion mt-1 text-cuerpo-s text-texto-suave">{t(`viva.lineas.${linea}.descripcion`)}</p>
        </div>
      </header>

      <div className="mt-8 flex-1">
        <Demo t={t} activo={activo} />
      </div>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-borde pt-4">
        <ul className="flex flex-wrap gap-2" aria-label={t('viva.enrutador.recibesLabel')}>
          {t(`viva.lineas.${linea}.entregables`).map((e) => (
            <li key={e} className="luz-pildora px-3 py-1 font-mono text-micro text-texto-suave">
              {e}
            </li>
          ))}
        </ul>
        {materia ? (
          <Link
            to={RUTA_PCB}
            className="luz-enlace inline-flex items-center gap-1 py-1 text-cuerpo-s font-bold text-acento hover:text-acento-hover"
          >
            {t('viva.banco.verPcb')} <IconoFlechaDerecha tamano={16} />
          </Link>
        ) : (
          <p className="font-mono text-micro text-texto-suave">{t('viva.banco.demoEjemplo')}</p>
        )}
      </footer>
    </article>
  );
};

export const BancoLineas = () => {
  const { t } = useTranslation();

  return (
    <section
      id="que-construimos"
      data-registro="expresivo"
      data-plano={t('viva.planos.notas.banco')}
      className="relative isolate scroll-mt-16"
      style={{ paddingBlock: 'var(--ay-esp-24)' }}
      aria-labelledby="que-construimos-titulo"
    >
      <div className="mx-auto max-w-2xl" style={{ paddingInline: 'var(--ay-margen)' }}>
        <header className="max-w-lectura" data-nodo>
          <p className="font-mono text-etiqueta uppercase text-acento">{t('viva.banco.etiqueta')}</p>
          <h2 id="que-construimos-titulo" className="mt-4 text-titulo-1 md:text-display-xl">
            <span className="luz-texto-plata">{t('viva.banco.titulo')}</span>
            <span className="luz-texto-luz">{t('viva.banco.acento')}</span>
            {t('viva.banco.tituloDespues')}
          </h2>
          <p className="viva-entradilla mt-6 text-cuerpo-l text-texto-suave">{t('viva.banco.entradilla')}</p>
        </header>

        {/* Propuesta 4.0 · Rejilla bento: las cuatro líneas a la vista, cada
            una en su tarjeta de cristal con la demo funcionando dentro. */}
        <div className="viva-rejilla-captura luz-bento mt-16">
          {LINEAS.map((linea) => (
            <TarjetaLinea key={linea} linea={linea} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

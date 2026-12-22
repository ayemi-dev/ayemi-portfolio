import { useTranslation } from 'react-i18next';
import { Boton } from '../components/ui/Boton';
import { conmutarPlanos, usePlanos } from './modos';

/**
 * Sin cajas negras · propuesta 3.0, §5.8 y §1.12
 *
 * Dice cómo se hizo la página (agentes de IA, personas que deciden, todo
 * escrito) y ofrece comprobarlo con el modo planos. Sustituye a la sección
 * Transparencia, que hoy no se pinta porque no hay demos publicadas.
 */
export const SinCajasNegras = () => {
  const { t } = useTranslation();
  const planos = usePlanos();
  const principios = t('viva.vista.principios');

  return (
    <section
      id="sin-cajas-negras"
      data-registro="expresivo"
      data-plano={t('viva.planos.notas.vista')}
      className="scroll-mt-16"
      style={{ paddingBlock: 'var(--ay-esp-24)' }}
      aria-labelledby="sin-cajas-negras-titulo"
    >
      <div className="mx-auto max-w-2xl" style={{ paddingInline: 'var(--ay-margen)' }}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <header className="lg:col-span-5" data-nodo>
            <p className="font-mono text-etiqueta uppercase text-acento">{t('viva.vista.etiqueta')}</p>
            <h2 id="sin-cajas-negras-titulo" className="mt-4 text-titulo-1 md:text-display-l">
              <span className="luz-texto-plata">{t('viva.vista.titulo')}</span>
              <span className="luz-texto-luz">{t('viva.vista.acento')}</span>
              {t('viva.vista.tituloDespues')}
            </h2>
            <p className="mt-4 text-cuerpo-l text-texto-suave">{t('viva.vista.entradilla')}</p>
            <Boton
              variante="secundario"
              tamano="grande"
              className="mt-8"
              aria-pressed={planos}
              onClick={() => conmutarPlanos()}
            >
              <span className="viva-planos-icono" aria-hidden="true" />
              {planos ? t('viva.vista.botonActivo') : t('viva.vista.boton')}
            </Boton>
          </header>

          <ol className="viva-principios flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
            {principios.map((p, i) => (
              <li key={p.titulo} data-foco="" className="viva-principio luz-tarjeta p-6 sm:p-8">
                <p className="font-mono text-etiqueta text-acento">0{i + 1}</p>
                <h3 className="mt-2 text-titulo-4">{p.titulo}</h3>
                <p data-captura-oculto="" className="mt-2 text-cuerpo-s text-texto-suave">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

/**
 * Cierre · el claim y la llave (§1.11; Cobre como salida, §3.2 de la 3.0)
 *
 * La Traza termina aquí: su último nodo es la salida en Cobre. El claim va en
 * Instrument Serif a tamaño display, en dos frases y sin exclamación, y nunca
 * al mismo nivel que el lema. Recoge además lo que quedaba de Quiénes somos:
 * empresa familiar con valores firmes (§1.1).
 */
export const CierreLlave = () => {
  const { t } = useTranslation();
  return (
    <section
      id="es-tuyo"
      data-registro="expresivo"
      data-plano={t('viva.planos.notas.cierre')}
      data-foco=""
      data-pausa=""
      className="viva-cierre luz-portada-cierre relative isolate overflow-hidden bg-lienzo-profundo"
      style={{ paddingBlock: 'var(--ay-esp-32)' }}
      aria-labelledby="es-tuyo-titulo"
    >
      <div className="luz-cierre-aurora" aria-hidden="true" />
      <div className="mx-auto max-w-2xl" style={{ paddingInline: 'var(--ay-margen)' }}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8" data-nodo>
            <p className="font-mono text-etiqueta uppercase text-materia">{t('viva.cierre.familia')}</p>
            {/* 4.0 · el claim a tamaño de escenario: plata y metal. */}
            <h2 id="es-tuyo-titulo" className="mt-6 text-display-l sm:text-display-xl md:text-display-2xl xl:text-display-3xl">
              <span className="luz-texto-plata block pb-2">{t('viva.cierre.claim1')}</span>
              <span className="luz-texto-metal block pb-4">{t('viva.cierre.claim2')}</span>
            </h2>
            <p className="mt-6 max-w-lectura text-cuerpo-l text-texto-suave">{t('viva.cierre.texto')}</p>
            <Boton variante="primario" tamano="grande" to="/#contacto" className="mt-8">
              {t('viva.cierre.boton')}
            </Boton>
          </div>
          <div className="hidden justify-center lg:col-span-4 lg:flex" aria-hidden="true">
            {/* La llave: monolineal, trazo constante, El Núcleo como acento (§3.12). */}
            <div className="viva-llave luz-llave relative h-80 w-80">
              <svg viewBox="0 0 320 320" className="h-full w-full">
                <defs>
                  <linearGradient id="luz-metal" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" className="luz-parada-1" />
                    <stop offset="55%" className="luz-parada-2" />
                    <stop offset="100%" className="luz-parada-3" />
                  </linearGradient>
                </defs>
                <circle cx="160" cy="160" r="150" className="luz-anillo-fino" />
                <g transform="translate(40 40)">
                  <circle cx="80" cy="120" r="52" className="viva-llave-anillo" />
                  <circle cx="80" cy="120" r="16" className="viva-llave-nucleo" />
                  <path
                    d="M 132 120 L 224 120 M 196 120 L 196 152 M 216 120 L 216 144"
                    className="viva-llave-tallo"
                  />
                </g>
              </svg>
              {/* La órbita gira entera, como capa (GPU). */}
              <svg viewBox="0 0 320 320" className="luz-llave-capa luz-giro-antihorario">
                <circle cx="160" cy="160" r="150" className="luz-anillo-arco-materia" strokeDasharray="90 852" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

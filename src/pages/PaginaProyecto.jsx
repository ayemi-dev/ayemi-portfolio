import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  IconoEnlaceExterno,
  IconoFlechaIzquierda,
  IconoVideo,
} from '../components/marca/Iconos';
import { Aviso } from '../components/ui/Aviso';
import { Boton } from '../components/ui/Boton';
import { buscarProyecto, diagramaDe, urlMedio } from '../config/proyectos';
import { RUTA_PROYECTOS } from '../config/secciones';
import { fijarUtmContenido, rastrear } from '../medicion/medicion';
import { useMovimientoReducido } from '../hooks/useMovimientoReducido';
import { VideoProyecto } from '../features/proyectos/VideoProyecto';
import { BloquePruebalo } from '../features/proyectos/BloquePruebalo';
import { DiagramaYStack } from '../features/proyectos/DiagramaYStack';
import { EntregaConLlaves } from '../features/proyectos/EntregaConLlaves';
import { CierreWhatsapp } from '../features/proyectos/CierreWhatsapp';
import { Carrusel, MarcoNavegador, MarcoTelefono } from '../features/proyectos/Marcos';
import { NoEncontrada } from './NoEncontrada';

/**
 * Página de un proyecto · `/casos/:slug` y `/proyectos/:slug` (R5, T6)
 * Portafolio 4.0 «Luz y materia» (guía del portafolio, 23/12/2026).
 *
 * La misma plantilla para casos de clientes y demos del Laboratorio. Orden
 * fijo de R5; un bloque sin datos no se pinta (R0.5):
 *
 *   cabecera   aurora, «volver», etiqueta (demostrativo o caso), h1 en plata,
 *              resumen, marcas ajenas, sitio, píldoras (categorías, video,
 *              demo) y el aviso de marca independiente del `cliente`
 *   vitrina    el video (o GIF) en un marco que se enciende
 *   1 y 2      El problema y Qué hicimos, lado a lado
 *              capturas: escritorio en marco de navegador, móvil en teléfono,
 *              cada grupo en su carrusel; después resultado y testimonio
 *   3          Pruébalo (solo laboratorio): la demo en vivo o la guiada
 *   4          Cómo está hecho: diagrama, stack y el código
 *   5          Lo que entregaríamos
 *   6          ¿Lo quieres para tu negocio? (WhatsApp, la única acción primaria)
 *
 * Al abrirla fija `utm_content=<slug>` si la visita no traía uno y dispara
 * `caso_visto` (R8) una sola vez por slug.
 */

const idiomaDe = (i18n) => (i18n.resolvedLanguage === 'en' ? 'en' : 'es');

const parrafos = (texto) => (texto ? texto.split('\n\n').filter(Boolean) : []);

/** Las capturas que se pueden publicar hoy según el permiso del cliente. */
const capturasDe = (proyecto) =>
  proyecto.permisoPersonal === true && (proyecto.capturasConPersonal ?? []).length > 0
    ? proyecto.capturasConPersonal
    : proyecto.imagenes ?? [];

const Etiqueta = ({ children, id }) => (
  <h2 id={id} className="font-mono text-etiqueta uppercase text-acento">
    {children}
  </h2>
);

const ANCHO = { paddingInline: 'var(--ay-margen)' };

export const PaginaProyecto = () => {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const reducido = useMovimientoReducido();
  const proyecto = buscarProyecto(slug);
  const visto = useRef(null);

  useEffect(() => {
    if (proyecto) fijarUtmContenido(proyecto.slug);
  }, [proyecto]);

  const slugVisto = proyecto?.slug;
  const tipoVisto = proyecto?.tipo;
  useEffect(() => {
    if (!slugVisto || visto.current === slugVisto) return;
    visto.current = slugVisto;
    rastrear('caso_visto', { proyecto: slugVisto, tipo: tipoVisto });
  }, [slugVisto, tipoVisto]);

  if (!proyecto) return <NoEncontrada />;

  const idioma = idiomaDe(i18n);
  const textos = proyecto.textos?.[idioma] ?? {};
  const esDemo = proyecto.tipo === 'laboratorio';
  const media = (ruta) => urlMedio(proyecto.slug, ruta);

  const problema = parrafos(textos.problema);
  const hicimos = parrafos(textos.solucion);
  const { video, gif, cliente, sitio, testimonio } = proyecto;
  const conGif = !video && gif && !reducido;
  const capturas = capturasDe(proyecto);
  const escritorio = capturas.filter((c) => c.ancho >= c.alto);
  const telefono = capturas.filter((c) => c.ancho < c.alto);
  const cifras = textos.cifras ?? [];
  const hayResultado = cifras.length > 0 || textos.resultado || textos.resultadoNegocio;
  const hayComo = diagramaDe(proyecto) || (proyecto.stack ?? []).length > 0 || esDemo;

  return (
    <article data-ubicacion={`caso-${proyecto.slug}`}>
      {/* ── Cabecera ─────────────────────────────────────────────────── */}
      <header className="luz-pagina-cabecera" data-foco="" data-pausa="">
        <div className="luz-aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div
          className="mx-auto max-w-2xl"
          style={{ ...ANCHO, paddingTop: 'var(--ay-esp-16)', paddingBottom: 'var(--ay-esp-12)' }}
        >
          <Link
            to={RUTA_PROYECTOS}
            className="luz-enlace inline-flex items-center gap-2 py-1 text-cuerpo-s text-texto-suave hover:text-texto"
          >
            <IconoFlechaIzquierda tamano={16} />
            {t('caso.volver')}
          </Link>

          <div className="mt-10 max-w-lg">
            <span className="luz-intro luz-pildora px-4 py-2 font-mono text-etiqueta uppercase text-texto-suave">
              <span className="luz-punto" aria-hidden="true" />
              {esDemo ? t('caso.demostrativo') : t('caso.etiqueta', { cliente })}
            </span>
            <h1
              className="luz-intro luz-texto-plata mt-6 pb-2 text-display-l md:text-display-xl"
              style={{ '--i': 1 }}
            >
              {textos.titulo}
            </h1>
            {textos.resumen && (
              <p className="luz-intro mt-6 max-w-lectura text-cuerpo-l text-texto-suave" style={{ '--i': 2 }}>
                {textos.resumen}
              </p>
            )}

            {(proyecto.marcasAjenas ?? []).length > 0 && (
              <ul className="mt-4 flex flex-col gap-1">
                {proyecto.marcasAjenas.map((marca) => (
                  <li key={marca} className="text-cuerpo-s text-texto-suave">
                    {t('caso.sinRelacion', { marca })}
                  </li>
                ))}
              </ul>
            )}

            <ul className="luz-intro mt-8 flex flex-wrap gap-2 font-mono text-micro text-texto-suave" style={{ '--i': 3 }}>
              {(proyecto.categorias ?? []).map((c) => (
                <li key={c} className="luz-pildora px-3 py-1">
                  {t(`proyectos.categorias.${c}`)}
                </li>
              ))}
              {video?.duracionSeg && (
                <li>
                  <a href="#video" className="luz-pildora ay-toque px-3 py-1 hover:text-texto">
                    <IconoVideo tamano={16} className="text-acento" />
                    {t('proyectos.conVideo', { s: Math.round(video.duracionSeg) })}
                  </a>
                </li>
              )}
              {esDemo && (
                <li>
                  <a href="#pruebalo" className="luz-pildora ay-toque px-3 py-1 hover:text-texto">
                    <span className="luz-punto" aria-hidden="true" data-materia={proyecto.demo?.url ? undefined : ''} />
                    {proyecto.demo?.url ? t('proyectos.demoEnVivo') : t('proyectos.demoGuiada')}
                  </a>
                </li>
              )}
            </ul>

            {sitio && (
              <a
                href={sitio}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-mono text-cuerpo-s text-texto-suave hover:text-acento"
              >
                {sitio.replace(/^https?:\/\//, '')}
                <IconoEnlaceExterno tamano={16} />
                <span className="sr-only">{t('pie.nuevaPestana')}</span>
              </a>
            )}

            {cliente && !esDemo && (
              <Aviso className="mt-8" titulo={t('trabajos.ficha.atribucionTitulo', { cliente })}>
                {t('trabajos.ficha.atribucionTexto', { cliente })}
              </Aviso>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-2xl" style={{ ...ANCHO, paddingBottom: 'var(--ay-esp-24)' }}>
        {/* ── Vitrina: el video ──────────────────────────────────────── */}
        {(video || conGif) && (
          <section id="video" aria-label={t('caso.verVideo')} className="scroll-mt-24">
            <div className="luz-tarjeta p-2 sm:p-3" data-foco="" data-encendida="">
              {video && (
                <VideoProyecto
                  mp4={media(video.mp4)}
                  webm={video.webm ? media(video.webm) : undefined}
                  poster={media(video.poster)}
                  titulo={textos.titulo}
                  controles
                />
              )}
              {conGif && (
                <img
                  src={media(gif.src)}
                  width={gif.ancho}
                  height={gif.alto}
                  alt={textos.titulo}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-xl"
                />
              )}
            </div>
          </section>
        )}

        {/* ── 1 y 2: el problema y qué hicimos ───────────────────────── */}
        {(problema.length > 0 || hicimos.length > 0) && (
          <section aria-labelledby="historia" className="mt-16 grid gap-6 lg:grid-cols-12">
            <h2 id="historia" className="sr-only">
              {t('caso.problema')} · {t('caso.hicimos')}
            </h2>
            {problema.length > 0 && (
              <div className="luz-tarjeta p-6 sm:p-8 lg:col-span-5" data-foco="">
                <p className="font-mono text-etiqueta uppercase text-materia">{t('caso.problema')}</p>
                {problema.map((p) => (
                  <p key={p} className="mt-4 text-cuerpo-l text-texto">
                    {p}
                  </p>
                ))}
              </div>
            )}
            {hicimos.length > 0 && (
              <div
                className={`luz-tarjeta p-6 sm:p-8 ${problema.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}`}
                data-foco=""
              >
                <p className="font-mono text-etiqueta uppercase text-acento">{t('caso.hicimos')}</p>
                <ul className="mt-4 flex flex-col gap-4">
                  {hicimos.map((punto) => (
                    <li key={punto} className="flex gap-3 text-cuerpo text-texto-suave">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-acento" aria-hidden="true" />
                      {punto}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* ── Capturas ───────────────────────────────────────────────── */}
        {capturas.length > 0 && (
          <section aria-labelledby="capturas" className="mt-24">
            <Etiqueta id="capturas">{t('caso.capturas')}</Etiqueta>
            <div className="mt-8 flex flex-col gap-16">
              {escritorio.length > 0 && (
                <Carrusel etiqueta={t('caso.enEscritorio')}>
                  {escritorio.map((c) => (
                    <figure key={c.src}>
                      <MarcoNavegador slug={proyecto.slug} imagen={c} idioma={idioma} />
                      {/* Sin pie propio se muestra el alt, oculto al lector de
                          pantalla para que no lo lea dos veces. */}
                      <figcaption
                        className="mt-3 text-cuerpo-s text-texto-suave"
                        aria-hidden={c.pie?.[idioma] ? undefined : 'true'}
                      >
                        {c.pie?.[idioma] ?? c.alt?.[idioma]}
                      </figcaption>
                    </figure>
                  ))}
                </Carrusel>
              )}
              {telefono.length > 0 && (
                <Carrusel etiqueta={t('caso.enTelefono')} telefonos>
                  {telefono.map((c) => (
                    <figure key={c.src}>
                      <MarcoTelefono slug={proyecto.slug} imagen={c} idioma={idioma} />
                    </figure>
                  ))}
                </Carrusel>
              )}
            </div>
          </section>
        )}

        {/* ── Resultado y testimonio (casos de clientes) ─────────────── */}
        {hayResultado && (
          <section aria-labelledby="resultado" className="mt-24">
            <Etiqueta id="resultado">{t('caso.resultado')}</Etiqueta>
            {cifras.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                {cifras.map(({ que, valor }) => (
                  <div key={que} className="luz-cifra p-5">
                    <dt className="text-cuerpo-s text-texto-suave">{que}</dt>
                    <dd className="luz-texto-luz mt-1 font-mono text-titulo-2 font-bold">{valor}</dd>
                  </div>
                ))}
              </dl>
            )}
            {textos.resultado && (
              <p className="mt-6 max-w-lectura text-cuerpo-l text-texto-suave">{textos.resultado}</p>
            )}
            {textos.resultadoNegocio && (
              <p className="mt-4 max-w-lectura text-cuerpo-l text-texto-suave">{textos.resultadoNegocio}</p>
            )}
          </section>
        )}

        {testimonio && (
          <section aria-labelledby="testimonio" className="mt-24">
            <Etiqueta id="testimonio">{t('caso.testimonio')}</Etiqueta>
            <blockquote className="luz-tarjeta mt-6 max-w-lg p-8 sm:p-10" data-foco="" data-materia="">
              {/* §3.6 · Instrument Serif en redonda: el sitio no carga su cursiva. */}
              <p className="font-serif text-titulo-2 font-normal text-texto">«{testimonio.cita}»</p>
              <footer className="mt-6 text-cuerpo-s text-texto-suave">
                {testimonio.autor}
                {testimonio.cargo && <span>, {testimonio.cargo}</span>}
              </footer>
            </blockquote>
          </section>
        )}

        {/* ── 3: Pruébalo ────────────────────────────────────────────── */}
        {esDemo && (
          <section id="pruebalo" aria-labelledby="pruebalo-titulo" className="mt-24 scroll-mt-24">
            <Etiqueta id="pruebalo-titulo">{t('caso.pruebalo')}</Etiqueta>
            <div className="luz-tarjeta mt-6 p-6 sm:p-8" data-foco="" data-encendida="">
              <BloquePruebalo demo={proyecto.demo} proyecto={proyecto} idioma={idioma} />
            </div>
          </section>
        )}

        {/* ── 4: Cómo está hecho ─────────────────────────────────────── */}
        {hayComo && (
          <section aria-labelledby="como" className="mt-24">
            <Etiqueta id="como">{t('caso.comoEstaHecho')}</Etiqueta>
            <div className="mt-6">
              <DiagramaYStack proyecto={proyecto} idioma={idioma} />
            </div>
          </section>
        )}

        {/* ── 5: Lo que entregaríamos ────────────────────────────────── */}
        <section aria-labelledby="entrega" className="mt-24">
          <Etiqueta id="entrega">{t('caso.entregariamos')}</Etiqueta>
          <div className="luz-tarjeta mt-6 p-6 sm:p-8" data-foco="" data-materia="">
            <EntregaConLlaves entregamos={textos.entregamos ?? []} />
          </div>
        </section>

        {/* ── 6: cierre ──────────────────────────────────────────────── */}
        <CierreWhatsapp proyecto={proyecto} idioma={idioma} />

        <div className="mt-16">
          <Boton variante="secundario" to={RUTA_PROYECTOS}>
            <IconoFlechaIzquierda tamano={16} />
            {t('caso.volver')}
          </Boton>
        </div>
      </div>
    </article>
  );
};

export default PaginaProyecto;

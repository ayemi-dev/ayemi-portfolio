import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { IconoFlechaDerecha, IconoVideo } from '../../components/marca/Iconos';
import { RUTA_CASOS, RUTA_PROYECTOS } from '../../config/secciones';
import { MarcoNavegador } from './Marcos';

/**
 * Tarjeta de un proyecto · portafolio 4.0 (refactorización 2026-11, R4.1)
 *
 * La captura va en un marco de navegador que se acerca al pasar; debajo,
 * la etiqueta del tipo, el título, el resumen, lo que trae la ficha (video,
 * demo en vivo o guiada) y hasta cuatro tecnologías con «+N».
 *
 * `destacada` ocupa dos columnas y pone la captura al lado del texto en
 * pantallas grandes: es la ficha más reciente de cada grupo.
 *
 * Las demos del Laboratorio llevan «Proyecto demostrativo» (R0.6): nunca se
 * presentan como trabajo para clientes. Los casos van a /casos/<slug>; las
 * demos, a /proyectos/<slug>.
 *
 * §5.5 · El enlace está en el título y se estira sobre toda la tarjeta con un
 * pseudoelemento: el nombre accesible es solo el título.
 */

const idiomaDe = (i18n) => (i18n.resolvedLanguage === 'en' ? 'en' : 'es');

const VISIBLES = 4;

const rutaDeProyecto = (proyecto) =>
  `${proyecto.tipo === 'laboratorio' ? RUTA_PROYECTOS : RUTA_CASOS}/${proyecto.slug}`;

/** La primera captura horizontal: la vertical se ve mal en un marco ancho. */
const portadaDe = (proyecto) =>
  (proyecto.imagenes ?? []).find((i) => i.ancho >= i.alto) ?? proyecto.imagenes?.[0];

export const TarjetaProyecto = ({ proyecto, destacada = false }) => {
  const { t, i18n } = useTranslation();
  const idioma = idiomaDe(i18n);
  const textos = proyecto.textos[idioma];
  const imagen = portadaDe(proyecto);
  const stack = proyecto.stack ?? [];
  const esDemo = proyecto.tipo === 'laboratorio';
  const segundos = proyecto.video?.duracionSeg;

  return (
    <li
      className={`luz-tarjeta group relative flex flex-col p-3 ${destacada ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8' : ''}`}
      data-foco=""
      data-elevable=""
    >
      {imagen && (
        <MarcoNavegador
          slug={proyecto.slug}
          imagen={imagen}
          idioma={idioma}
          prioridad={destacada}
          recorte
          className={destacada ? 'lg:col-span-7' : ''}
        />
      )}

      <div className={`flex flex-1 flex-col p-4 sm:p-5 ${destacada ? 'lg:col-span-5 lg:py-8 lg:pr-6' : ''}`}>
        <span className="font-mono text-etiqueta uppercase text-acento">
          {esDemo ? t('proyectos.demostrativo') : t('caso.clienteEtiqueta')}
        </span>

        <h3 className={`mt-3 text-texto ${destacada ? 'text-titulo-2' : 'text-titulo-3'}`}>
          <Link
            to={rutaDeProyecto(proyecto)}
            className="rounded-sm text-texto transition-colors duration-rapida ease-estandar after:absolute after:inset-0 after:rounded-2xl group-hover:text-acento"
          >
            {textos.titulo}
          </Link>
        </h3>

        <p className="mt-3 text-cuerpo text-texto-suave">{textos.resumen}</p>

        <ul className="mt-5 flex flex-wrap gap-2 font-mono text-micro text-texto-suave">
          {segundos && (
            <li className="luz-pildora px-3 py-1">
              <IconoVideo tamano={16} className="text-acento" />
              {t('proyectos.conVideo', { s: Math.round(segundos) })}
            </li>
          )}
          {esDemo && (
            <li className="luz-pildora px-3 py-1">
              <span className="luz-punto" aria-hidden="true" data-materia={proyecto.demo?.url ? undefined : ''} />
              {proyecto.demo?.url ? t('proyectos.demoEnVivo') : t('proyectos.demoGuiada')}
            </li>
          )}
        </ul>

        {stack.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-6">
            {/* texto-suave: texto-tenue sobre superficie da 4.41:1 (Decisión 2026-11-20, T12). */}
            {stack.slice(0, VISIBLES).map((nombre) => (
              <li
                key={nombre}
                className="rounded-xs border border-borde px-2 py-1 font-mono text-micro text-texto-suave"
              >
                {nombre}
              </li>
            ))}
            {stack.length > VISIBLES && (
              <li className="px-1 py-1 font-mono text-micro text-texto-suave">
                {t('proyectos.masPiezas', { count: stack.length - VISIBLES })}
              </li>
            )}
          </ul>
        )}

        <span
          className="mt-6 inline-flex items-center gap-2 text-cuerpo-s font-bold text-acento"
          aria-hidden="true"
        >
          {t('proyectos.verProyecto')}
          <IconoFlechaDerecha tamano={16} className="transition-transform duration-media ease-estandar group-hover:translate-x-1" />
        </span>
      </div>
    </li>
  );
};

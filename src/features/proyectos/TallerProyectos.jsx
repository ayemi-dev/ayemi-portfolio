import { useTranslation } from 'react-i18next';
import { EN_CURSO } from '../../config/enCurso';

/**
 * «En el taller» · galería `/proyectos` · portafolio 4.0
 *
 * Los proyectos que todavía no tienen ficha (config/enCurso.js): qué
 * demuestran y en qué punto están. Sin enlaces ni capturas, para no prometer
 * más de lo que hay. El punto cian late si la demo ya corre en pruebas; el de
 * Cobre queda quieto mientras el proyecto sigue en construcción.
 */

const idiomaDe = (i18n) => (i18n.resolvedLanguage === 'en' ? 'en' : 'es');

export const TallerProyectos = () => {
  const { t, i18n } = useTranslation();
  const idioma = idiomaDe(i18n);

  if (EN_CURSO.length === 0) return null;

  return (
    <section id="taller" aria-labelledby="taller-titulo" className="mt-32 scroll-mt-24">
      <span className="luz-pildora px-4 py-2 font-mono text-etiqueta uppercase text-texto-suave">
        <span className="luz-punto" aria-hidden="true" />
        {t('proyectos.taller.etiqueta')}
      </span>
      <h2 id="taller-titulo" className="mt-6 max-w-lectura text-titulo-1 text-texto">
        {t('proyectos.taller.titulo')}
        <span className="text-acento">{t('proyectos.taller.acento')}</span>
        {t('proyectos.taller.tituloDespues')}
      </h2>
      <p className="mt-4 max-w-lectura text-cuerpo-l text-texto-suave">{t('proyectos.taller.entradilla')}</p>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {EN_CURSO.map((p) => {
          const textos = p.textos[idioma];
          const enPruebas = p.estado === 'staging';
          return (
            <li key={p.slug} className="luz-tarjeta flex flex-col p-6 sm:p-8" data-foco="">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="luz-pildora px-3 py-1 font-mono text-micro text-texto-suave">
                  <span className="luz-punto" aria-hidden="true" data-materia={enPruebas ? undefined : ''} />
                  {t(`proyectos.taller.estados.${p.estado}`)}
                </span>
                <span className="font-mono text-micro uppercase text-texto-suave">
                  {t(`proyectos.categorias.${p.categoria}`)}
                </span>
              </div>
              <h3 className="mt-6 text-titulo-3 text-texto">{textos.titulo}</h3>
              <p className="mt-3 text-cuerpo text-texto-suave">{textos.resumen}</p>
              <p className="mt-6 border-t border-borde pt-4 font-mono text-cuerpo-s text-texto">{textos.dato}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.piezas.map((pieza) => (
                  <li
                    key={pieza}
                    className="rounded-xs border border-borde px-2 py-1 font-mono text-micro text-texto-suave"
                  >
                    {pieza}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

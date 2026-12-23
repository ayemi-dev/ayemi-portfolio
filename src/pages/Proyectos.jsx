import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Boton } from '../components/ui/Boton';
import { EstadoConEmi } from '../components/marca/EstadoConEmi';
import { FiltrosProyectos } from '../features/proyectos/FiltrosProyectos';
import { TarjetaProyecto } from '../features/proyectos/TarjetaProyecto';
import { TallerProyectos } from '../features/proyectos/TallerProyectos';
import { EN_CURSO } from '../config/enCurso';
import {
  categorias,
  porTipo,
  proyectosPublicados,
  slugDeStack,
  stacks,
} from '../config/proyectos';

/**
 * Proyectos · `/proyectos` · refactorización 2026-11 (R3.1, R4, T5)
 *
 * La galería del portafolio, en dos grupos con ancla propia:
 *
 *   #casos ........ Casos de clientes
 *   #laboratorio .. Proyectos del Laboratorio (cada tarjeta, «Proyecto
 *                   demostrativo»)
 *
 * Un grupo sin fichas publicadas, o sin ninguna que pase los filtros, no se
 * pinta (R0.5).
 *
 * FILTROS (R4.2). Viven en la URL para poder compartirlos:
 * `?tipo=pagos,ia&stack=nextjs`. Varios valores de un mismo grupo se suman
 * (basta con que la ficha tenga uno); los dos grupos se combinan (la ficha
 * cumple los dos). La URL se reemplaza en lugar de apilarse, para que «atrás»
 * salga de la galería en vez de deshacer filtros uno a uno.
 *
 * Sin resultados (R4.3): Emi en estado vacío y el botón «Quitar filtros».
 *
 * PORTAFOLIO 4.0 (guía del 23/12/2026). Cabecera con aurora y tres cifras
 * (publicados, demos del laboratorio y proyectos en el taller), la ficha
 * más reciente de cada grupo destacada a dos columnas y, al final, «En el
 * taller» con lo que aún no tiene ficha (config/enCurso.js).
 *
 * §5.5 · El titular de la cabecera es el h1; los grupos son h2 y las
 * tarjetas h3. El contador de resultados va en una región
 * `aria-live` para que el lector de pantalla lo anuncie al filtrar.
 */

/** Orden de las categorías: el del esquema, no el de aparición. */
const ORDEN_CATEGORIAS = ['tiendas', 'pagos', 'ia', 'integraciones', 'hardware'];

const GRUPOS = [
  { id: 'casos', tipo: 'caso-cliente' },
  { id: 'laboratorio', tipo: 'laboratorio' },
];

/** `pagos,ia` → ['pagos', 'ia'], sin vacíos ni repetidos. */
const valoresDe = (parametro) => [
  ...new Set(
    (parametro ?? '')
      .split(',')
      .map((v) => v.trim().toLowerCase())
      .filter(Boolean)
  ),
];

const cumple = (proyecto, tiposActivos, stacksActivos) =>
  (tiposActivos.length === 0 ||
    (proyecto.categorias ?? []).some((c) => tiposActivos.includes(c))) &&
  (stacksActivos.length === 0 ||
    (proyecto.stack ?? []).some((s) => stacksActivos.includes(slugDeStack(s))));

export const Proyectos = () => {
  const { t } = useTranslation();
  const [parametros] = useSearchParams();
  const navigate = useNavigate();
  const { hash } = useLocation();

  const tiposActivos = valoresDe(parametros.get('tipo'));
  const stacksActivos = valoresDe(parametros.get('stack'));

  const opcionesTipo = ORDEN_CATEGORIAS.filter((c) => categorias().includes(c)).map(
    (valor) => ({ valor, texto: t(`proyectos.categorias.${valor}`) })
  );
  const opcionesStack = stacks().map((nombre) => ({
    valor: slugDeStack(nombre),
    texto: nombre,
  }));

  /* Las comas se escriben tal cual: los valores son slugs y así la URL se
     lee y se comparte como `?tipo=pagos,ia`. */
  const irA = (tipos, stacksSel) => {
    const partes = [];
    if (tipos.length > 0) partes.push(`tipo=${tipos.map(encodeURIComponent).join(',')}`);
    if (stacksSel.length > 0)
      partes.push(`stack=${stacksSel.map(encodeURIComponent).join(',')}`);
    navigate(
      { search: partes.length > 0 ? `?${partes.join('&')}` : '', hash },
      { replace: true, preventScrollReset: true }
    );
  };

  const alternar = (lista, valor) =>
    lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor];

  const cambiar = (grupo, valor) =>
    grupo === 'tipo'
      ? irA(alternar(tiposActivos, valor), stacksActivos)
      : irA(tiposActivos, alternar(stacksActivos, valor));

  const grupos = GRUPOS.map((grupo) => ({
    ...grupo,
    proyectos: porTipo(grupo.tipo).filter((p) => cumple(p, tiposActivos, stacksActivos)),
  })).filter((grupo) => grupo.proyectos.length > 0);

  const total = grupos.reduce((suma, grupo) => suma + grupo.proyectos.length, 0);

  const cifras = [
    { valor: proyectosPublicados().length, texto: t('proyectos.cifras.publicados') },
    { valor: porTipo('laboratorio').length, texto: t('proyectos.cifras.laboratorio') },
    { valor: EN_CURSO.length, texto: t('proyectos.cifras.enCurso') },
  ].filter((c) => c.valor > 0);

  return (
    <div data-ubicacion="proyectos">
      <header className="luz-pagina-cabecera" data-foco="" data-pausa="">
        <div className="luz-aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div
          className="mx-auto max-w-2xl"
          style={{
            paddingInline: 'var(--ay-margen)',
            paddingTop: 'var(--ay-esp-24)',
            paddingBottom: 'var(--ay-esp-16)',
          }}
        >
          <span className="luz-intro luz-pildora px-4 py-2 font-mono text-etiqueta uppercase text-texto-suave">
            <span className="luz-punto" aria-hidden="true" />
            {t('proyectos.etiqueta')}
          </span>
          <h1
            className="luz-intro luz-texto-plata mt-8 max-w-lg pb-2 text-display-l md:text-display-xl xl:text-display-2xl"
            style={{ '--i': 1 }}
          >
            {t('proyectos.titulo')}
            <span className="luz-texto-luz">{t('proyectos.acento')}</span>
            {t('proyectos.tituloDespues')}
          </h1>
          <p className="luz-intro mt-6 max-w-lectura text-cuerpo-l text-texto-suave" style={{ '--i': 2 }}>
            {t('proyectos.entradilla')}
          </p>

          {cifras.length > 0 && (
            <dl className="luz-intro mt-12 grid max-w-lectura grid-cols-3 gap-3 sm:gap-4" style={{ '--i': 3 }}>
              {cifras.map((c) => (
                <div key={c.texto} className="luz-cifra flex flex-col-reverse px-4 py-4 sm:px-6 sm:py-5">
                  <dt className="mt-1 text-cuerpo-s text-texto-suave">{c.texto}</dt>
                  <dd className="luz-texto-luz font-mono text-titulo-2 font-bold sm:text-titulo-1 lg:text-display-l">{c.valor}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      <section
        id="proyectos"
        aria-label={t('proyectos.etiqueta')}
        className="mx-auto max-w-2xl"
        style={{ paddingInline: 'var(--ay-margen)', paddingBottom: 'var(--ay-esp-32)' }}
      >

      <FiltrosProyectos
        tipos={opcionesTipo}
        stacks={opcionesStack}
        tiposActivos={tiposActivos}
        stacksActivos={stacksActivos}
        onCambiar={cambiar}
      />

      <p
        role="status"
        aria-live="polite"
        className="mt-8 font-mono text-cuerpo-s text-texto-suave"
      >
        {t('proyectos.contador', { count: total })}
      </p>

      {total === 0 ? (
        <EstadoConEmi
          estado="vacio"
          titulo={t('proyectos.vacioTitulo')}
          className="mt-12"
          accion={
            <Boton variante="secundario" onClick={() => irA([], [])}>
              {t('proyectos.quitarFiltros')}
            </Boton>
          }
        >
          {t('proyectos.vacioTexto')}
        </EstadoConEmi>
      ) : (
        grupos.map((grupo) => (
          <section
            key={grupo.id}
            id={grupo.id}
            aria-labelledby={`${grupo.id}-titulo`}
            className="mt-16 scroll-mt-16"
          >
            <h2 id={`${grupo.id}-titulo`} className="text-titulo-1 text-texto">
              {t(`proyectos.grupos.${grupo.id}`)}
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {grupo.proyectos.map((proyecto, i) => (
                <TarjetaProyecto key={proyecto.slug} proyecto={proyecto} destacada={i === 0} />
              ))}
            </ul>
          </section>
        ))
      )}

        <TallerProyectos />
      </section>
    </div>
  );
};

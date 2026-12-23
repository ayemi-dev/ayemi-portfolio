import { useTranslation } from 'react-i18next';
import { Boton } from '../../components/ui/Boton';
import { IconoCodigo, IconoEnlaceExterno } from '../../components/marca/Iconos';
import { diagramaDe, mensajeDeProyecto } from '../../config/proyectos';
import { enlaceWhatsapp } from '../../config/sitio';

/**
 * «Cómo está hecho» · diagrama SVG, stack y enlace al código (R5.4)
 *
 * El diagrama va en línea (`diagramaDe`, texto saneado) para que sus clases
 * hereden los tokens `var(--ay-*)` y cambie con el tema. El SVG trae su propio
 * `role="img"`, `<title>` y `<desc>` (§5.5).
 *
 * Lo que la ficha no trae no se pinta. Si no queda nada, la página no pinta
 * el bloque.
 */

export const DiagramaYStack = ({ proyecto, idioma }) => {
  const { t } = useTranslation();
  const svg = diagramaDe(proyecto);
  const stack = proyecto.stack ?? [];
  const esDemo = proyecto.tipo === 'laboratorio';

  return (
    <div className="flex flex-col gap-6">
      {svg && (
        /* En móvil el diagrama no se encoge por debajo de 30 rem (su texto
           quedaría ilegible): se desplaza dentro de su lámina, que recibe el
           foco para poder recorrerla con el teclado. */
        <div className="luz-tarjeta p-2 sm:p-3" data-foco="">
          <div
            role="region"
            aria-label={t('caso.comoEstaHecho')}
            tabIndex={0}
            className="luz-lamina"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </div>
      )}

      {(stack.length > 0 || proyecto.codigo || esDemo) && (
        <div className="grid gap-6 lg:grid-cols-12">
          {stack.length > 0 && (
            <div className={`luz-tarjeta p-6 sm:p-8 ${proyecto.codigo || esDemo ? 'lg:col-span-7' : 'lg:col-span-12'}`} data-foco="">
              <h3 className="font-mono text-etiqueta uppercase text-texto-suave">{t('caso.pila')}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stack.map((pieza) => (
                  <li
                    key={pieza}
                    className="luz-pildora px-3 py-1 font-mono text-micro text-texto-suave"
                  >
                    {pieza}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(proyecto.codigo || esDemo) && (
            <div className={`luz-tarjeta flex flex-col p-6 sm:p-8 ${stack.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'}`} data-foco="">
              <span className="luz-icono text-acento" aria-hidden="true">
                <IconoCodigo tamano={24} />
              </span>
              <h3 className="mt-4 text-titulo-3 text-texto">{t('caso.codigoTitulo')}</h3>
              {proyecto.codigo ? (
                <div className="mt-4">
                  <Boton variante="terciario" href={proyecto.codigo} target="_blank" rel="noopener noreferrer">
                    {t('caso.verCodigo')}
                    <IconoEnlaceExterno tamano={16} />
                    <span className="sr-only">{t('pie.nuevaPestana')}</span>
                  </Boton>
                </div>
              ) : (
                <>
                  <p className="mt-2 text-cuerpo text-texto-suave">{t('caso.codigoSolicitud')}</p>
                  <div className="mt-auto pt-4">
                    <Boton
                      variante="terciario"
                      href={enlaceWhatsapp(mensajeDeProyecto(proyecto, idioma, 'caso.mensajeCodigo'))}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('caso.codigoBoton')}
                      <span className="sr-only">{t('pie.nuevaPestana')}</span>
                    </Boton>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DiagramaYStack;

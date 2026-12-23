import { useTranslation } from 'react-i18next';
import { Boton } from '../../components/ui/Boton';
import { enlaceWhatsapp } from '../../config/sitio';
import { mensajeDeProyecto } from '../../config/proyectos';

/**
 * «¿Lo quieres para tu negocio?» · cierre de la página de caso (R5.6)
 *
 * §5.3 · La única acción primaria de la página: WhatsApp con el título del
 * caso en el mensaje. El origen UTM (con `utm_content=<slug>`, que fija la
 * página) lo añade `conOrigenWhatsapp` al pulsar.
 */

export const CierreWhatsapp = ({ proyecto, idioma }) => {
  const { t } = useTranslation();

  return (
    <section
      className="luz-tarjeta relative mt-24 overflow-hidden p-8 sm:p-12 lg:p-16"
      data-foco=""
      data-encendida=""
      data-pausa=""
    >
      <div className="luz-cierre-aurora" aria-hidden="true" />
      <h2 className="max-w-lectura text-display-l text-texto">{t('caso.cierreTitulo')}</h2>
      <p className="mt-4 max-w-lectura text-cuerpo-l text-texto-suave">{t('caso.cierreEntradilla')}</p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Boton
          variante="primario"
          tamano="grande"
          href={enlaceWhatsapp(mensajeDeProyecto(proyecto, idioma))}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('caso.cierreBoton')}
          <span className="sr-only">{t('pie.nuevaPestana')}</span>
        </Boton>
      </div>
    </section>
  );
};

export default CierreWhatsapp;

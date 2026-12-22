import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Emi } from '../components/marca/Emi';
import { Boton } from '../components/ui/Boton';
import { CONTACTO } from '../config/sitio';
import { conOrigenWhatsapp, rastrear } from '../medicion/medicion';
import { CampoCorriente } from './CampoCorriente';
import { enrutar } from './enrutar';
import { useEmiVivo } from './useEmiVivo';
import { ICONO_LINEA } from './lineasIconos';

/**
 * Portada viva · propuesta 3.0
 *
 * La señal de entrada del circuito (§1 de la propuesta): quien llega escribe
 * su idea y Emi traza la ruta hacia la línea que la construiría, el primer
 * paso y lo que le quedaría a su nombre. La ruta sale por WhatsApp con la
 * idea ya escrita.
 *
 * Propuesta 4.0 (Luz y materia): aurora y horizonte de luz detrás, titular en
 * plata y luz, la barra de órdenes de cristal con borde de luz giratorio y Emi
 * en un escenario. Al bajar, el contenido se aleja (data-desplaza="salida").
 *
 * Registro expresivo en el fondo (El Campo) y funcional en el formulario
 * (§3.0: por bloques, nunca mezclados). El h1 alterna serif y sans por
 * bloques, no en la misma línea (§3.9).
 *
 * Estados de Emi (§4.9): llega → feliz/saludando; escribe → atento;
 * envía → procesando; resultado → celebrando; 30 s quieto → reposo. Cada
 * cambio que informa algo se anuncia también en texto (aria-live).
 */

const DURACION_TRAZO = 700; // lo que tarda en dibujarse la ruta

export const PortadaViva = () => {
  const { t } = useTranslation();
  const idCampo = useId();
  const [idea, setIdea] = useState('');
  const [estado, setEstado] = useState('inicio'); // inicio · escribiendo · procesando · listo · sinRuta
  const [ruta, setRuta] = useState([]);
  const [saluda, setSaluda] = useState(true);
  const [aviso, setAviso] = useState('');
  const campo = useRef(null);
  const temporizador = useRef(null);

  const parpadea = ['inicio', 'escribiendo', 'listo'].includes(estado);
  const { ref: refEmi, mirada, parpado, inactivo } = useEmiVivo({ parpadea });

  // Saluda 2 s al llegar y vuelve a flotar (§4.9).
  useEffect(() => {
    const id = setTimeout(() => setSaluda(false), 2000);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => () => clearTimeout(temporizador.current), []);

  const enReposo = inactivo && (estado === 'inicio' || estado === 'escribiendo');
  const EMI = {
    inicio: { expresion: 'feliz', pose: saluda ? 'saludando' : 'flotando', voz: 'saludo' },
    escribiendo: { expresion: 'atento', pose: 'flotando', voz: 'escuchando' },
    procesando: { expresion: 'procesando', pose: 'flotando', voz: 'procesando' },
    listo: { expresion: 'celebrando', pose: 'celebrando', voz: 'listo' },
    sinRuta: { expresion: 'atento', pose: 'senalando', voz: 'sinRuta' },
  }[estado];
  const emi = enReposo ? { expresion: 'reposo', pose: 'flotando', voz: 'reposo' } : EMI;

  const trazar = (texto) => {
    const limpia = texto.trim();
    if (!limpia) {
      setAviso(t('viva.enrutador.vacia'));
      campo.current?.focus();
      return;
    }
    setAviso('');
    setEstado('procesando');
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => {
      const lineas = enrutar(limpia);
      setRuta(lineas);
      setEstado(lineas.length ? 'listo' : 'sinRuta');
      rastrear('idea_enrutada', { lineas: lineas.join('+') || 'ninguna' });
    }, DURACION_TRAZO);
  };

  const alEnviar = (e) => {
    e.preventDefault();
    trazar(idea);
  };

  const usarEjemplo = (ejemplo) => {
    setIdea(ejemplo);
    trazar(ejemplo);
  };

  const otra = () => {
    setEstado('inicio');
    setRuta([]);
    setIdea('');
    campo.current?.focus();
  };

  const nombres = ruta.map((l) => t(`viva.lineas.${l}.nombre`)).join(t('viva.enrutador.y'));
  const mensaje = ruta.length
    ? t('viva.enrutador.mensaje', { idea: idea.trim(), lineas: nombres })
    : t('viva.enrutador.mensajeSinRuta', { idea: idea.trim() });
  const enlaceWhatsapp = conOrigenWhatsapp(
    `${CONTACTO.whatsapp.enlace}?text=${encodeURIComponent(mensaje)}`
  );
  const resultado = estado === 'listo' || estado === 'sinRuta';
  const ejemplos = t('viva.enrutador.ejemplos');

  return (
    <section
      id="inicio"
      data-registro="expresivo"
      data-plano={t('viva.planos.notas.portada')}
      data-foco=""
      data-desplaza="salida"
      data-pausa=""
      className="viva-portada luz-portada relative isolate overflow-hidden"
    >
      {/* Propuesta 4.0 · Aurora, El Campo como textura y el horizonte de luz. */}
      <div className="luz-aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="viva-campo absolute inset-0 -z-10" aria-hidden="false">
        <CampoCorriente className="h-full w-full" alt={t('viva.portada.campoAlt')} />
      </div>
      <div className="luz-horizonte" aria-hidden="true" />

      <div
        className="luz-portada-contenido mx-auto grid max-w-2xl items-center gap-12 lg:grid-cols-12 lg:gap-8"
        style={{
          paddingInline: 'var(--ay-margen)',
          paddingBlock: 'calc(var(--ay-esp-24) + var(--ay-esp-8)) var(--ay-esp-32)',
        }}
      >
        {/* ── Mensaje y enrutador ───────────────────────────────────────── */}
        <div className="lg:col-span-7">
          <p
            className="luz-intro luz-pildora px-4 py-2 font-mono text-etiqueta uppercase text-texto-suave"
            style={{ '--i': 0 }}
          >
            <span className="luz-punto" aria-hidden="true" />
            {t('viva.portada.etiqueta')}
          </p>

          <h1 className="mt-8">
            <span
              className="luz-intro luz-texto-plata block pb-2 text-display-xl md:text-display-2xl xl:text-display-3xl"
              style={{ '--i': 1 }}
            >
              {t('viva.portada.tituloSerif')}
            </span>
            <span className="luz-intro block text-display-l md:text-display-xl" style={{ '--i': 2 }}>
              {t('viva.portada.tituloAntes')}
              <span className="luz-texto-luz">{t('viva.portada.tituloAcento')}</span>
              {t('viva.portada.tituloDespues')}
            </span>
          </h1>

          <p
            className="viva-entradilla luz-intro mt-8 max-w-lectura text-cuerpo-l text-texto-suave"
            style={{ '--i': 3 }}
          >
            {t('viva.portada.descripcion')}
          </p>

          {/* ── Enrutador (registro funcional) ──────────────────────────── */}
          <div
            data-captura-oculto=""
            className="viva-enrutador luz-intro mt-10"
            style={{ '--i': 4 }}
            data-registro="funcional"
            data-plano={t('viva.planos.notas.enrutador')}
          >
            {!resultado ? (
              <form onSubmit={alEnviar} noValidate>
                <label htmlFor={idCampo} className="text-cuerpo-s font-bold text-texto-suave">
                  {t('viva.enrutador.etiqueta')}
                </label>
                {/* La barra de órdenes: cristal con un borde de luz que gira. */}
                <div className="luz-orden mt-3">
                <div className="luz-orden-interior flex flex-col gap-2 p-2 sm:flex-row sm:items-center sm:pl-5">
                  <input
                    ref={campo}
                    id={idCampo}
                    type="text"
                    value={idea}
                    maxLength={160}
                    autoComplete="off"
                    onChange={(e) => {
                      setIdea(e.target.value);
                      if (estado === 'inicio') setEstado('escribiendo');
                    }}
                    placeholder={ejemplos[0]}
                    aria-describedby={`${idCampo}-nota`}
                    aria-invalid={aviso ? true : undefined}
                    className="luz-orden-campo h-12 min-w-0 flex-1 px-3 text-cuerpo-l text-texto sm:px-0"
                  />
                  <Boton
                    variante="primario"
                    tamano="grande"
                    type="submit"
                    cargando={estado === 'procesando'}
                  >
                    {estado === 'procesando' ? t('viva.enrutador.trazando') : t('viva.enrutador.boton')}
                  </Boton>
                </div>
                </div>
                {aviso && (
                  <p className="mt-2 text-cuerpo-s text-atencion" role="alert">
                    {aviso}
                  </p>
                )}

                <p className="mt-6 text-micro text-texto-tenue">{t('viva.enrutador.ejemplosEtiqueta')}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {ejemplos.map((ejemplo) => (
                    <li key={ejemplo}>
                      <button
                        type="button"
                        onClick={() => usarEjemplo(ejemplo)}
                        className="ay-toque luz-pildora px-4 py-2 text-cuerpo-s text-texto-suave"
                      >
                        {ejemplo}
                      </button>
                    </li>
                  ))}
                </ul>
                <p id={`${idCampo}-nota`} className="mt-6 font-mono text-micro text-texto-tenue">
                  {t('viva.enrutador.nota')}
                </p>
              </form>
            ) : (
              <div className="viva-resultado luz-tarjeta p-6 sm:p-8" data-foco="" data-encendida="">
                <p className="font-mono text-etiqueta uppercase text-acento">
                  {t('viva.enrutador.resultadoEtiqueta')}
                </p>
                <p className="mt-2 text-cuerpo text-texto-suave">«{idea.trim()}»</p>

                {estado === 'listo' ? (
                  <ol className="viva-ruta mt-6">
                    <li className="viva-ruta-parada">
                      <span className="viva-ruta-nodo" aria-hidden="true" />
                      <p className="text-micro text-texto-tenue">{t('viva.enrutador.lineaLabel')}</p>
                      <ul className="mt-1 flex flex-col gap-1">
                        {ruta.map((linea) => {
                          const Icono = ICONO_LINEA[linea];
                          return (
                            <li key={linea} className="flex items-center gap-2 text-titulo-4">
                              <Icono tamano={20} className="shrink-0 text-acento" />
                              {t(`viva.lineas.${linea}.nombre`)}
                              <span className="text-cuerpo-s text-texto-suave">
                                · {t(`viva.lineas.${linea}.corto`)}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                    <li className="viva-ruta-parada">
                      <span className="viva-ruta-nodo" aria-hidden="true" />
                      <p className="text-micro text-texto-tenue">{t('viva.enrutador.primerPasoLabel')}</p>
                      <p className="mt-1 text-cuerpo">{t(`viva.lineas.${ruta[0]}.primerPaso`)}</p>
                    </li>
                    <li className="viva-ruta-parada viva-ruta-salida">
                      <span className="viva-ruta-nodo" aria-hidden="true" />
                      <p className="text-micro text-texto-tenue">{t('viva.enrutador.recibesLabel')}</p>
                      <p className="mt-1 font-mono text-cuerpo-s text-materia">
                        {[...new Set(ruta.flatMap((l) => t(`viva.lineas.${l}.entregables`)))].join(' · ')}
                      </p>
                    </li>
                  </ol>
                ) : (
                  <p className="mt-6 text-cuerpo">{t('viva.enrutador.sinRuta')}</p>
                )}

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Boton
                    variante="primario"
                    tamano="grande"
                    href={enlaceWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => rastrear('clic_whatsapp', { origen: 'enrutador' })}
                  >
                    {t('viva.enrutador.enviar')}
                  </Boton>
                  <Boton variante="secundario" tamano="grande" onClick={otra}>
                    {t('viva.enrutador.otra')}
                  </Boton>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Emi vivo, en su escenario (4.0: Emi se presenta como producto) ── */}
        <div
          className="luz-intro flex justify-center lg:col-span-5"
          style={{ '--i': 3 }}
          data-plano={t('viva.planos.notas.emi')}
        >
          <div className="relative flex w-full max-w-md flex-col">
            <div className="luz-escenario aspect-square w-full">
              <div className="luz-escenario-halo" aria-hidden="true" />
              <div className="luz-escenario-disco" aria-hidden="true" />
              {/* Tres capas: la fija y dos que giran enteras (GPU) en sentidos opuestos. */}
              <svg className="luz-escenario-anillos" viewBox="0 0 400 400" aria-hidden="true">
                <circle cx="200" cy="200" r="198" className="luz-anillo-fino" />
              </svg>
              <svg className="luz-escenario-anillos luz-giro-horario" viewBox="0 0 400 400" aria-hidden="true">
                <circle cx="200" cy="200" r="198" className="luz-anillo-arco" strokeDasharray="140 1104" />
              </svg>
              <svg className="luz-escenario-anillos luz-giro-antihorario" viewBox="0 0 400 400" aria-hidden="true">
                <circle cx="200" cy="200" r="176" className="luz-anillo-guiones" />
                <circle cx="200" cy="200" r="176" className="luz-anillo-arco-materia" strokeDasharray="70 1036" />
              </svg>
              <div className="luz-escenario-suelo" aria-hidden="true" />
              <div ref={refEmi}>
                <Emi
                  expresion={emi.expresion}
                  pose={emi.pose}
                  alto={260}
                  animada
                  respira
                  mirada={mirada}
                  parpado={parpado}
                  titulo={null}
                />
              </div>
            </div>
            <div className="viva-globo luz-globo luz-cristal relative order-first mb-2 max-w-xs self-start px-5 py-3 text-cuerpo lg:absolute lg:-left-4 lg:-top-2 lg:order-none lg:mb-0">
              <p aria-live="polite">{t(`viva.emi.${emi.voz}`)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

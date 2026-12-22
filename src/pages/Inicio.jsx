import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ProyectosDestacados } from '../features/proyectos/ProyectosDestacados';
import { OfertasEntrada } from '../features/ofertas/OfertasEntrada';
import { AnticipoLaboratorio } from '../features/laboratorio/AnticipoLaboratorio';
import { PreguntasFrecuentes } from '../features/confianza/PreguntasFrecuentes';
import { Contacto } from '../features/contact/Contacto';
import { Logotipo } from '../components/marca/Logotipo';
import { PortadaViva } from '../viva/PortadaViva';
import { BancoLineas } from '../viva/BancoLineas';
import { RutaMetodo } from '../viva/RutaMetodo';
import { SinCajasNegras, CierreLlave } from '../viva/VistaYCierre';
import { Traza } from '../viva/Traza';
import { useCaptura } from '../viva/modos';
import { Manifiesto } from '../luz/Manifiesto';

/**
 * Inicio · la landing
 * Propuesta de edición 3.0 del manual, «Identidad viva» (rama identidad-viva)
 *
 * Propuesta 4.0 «Luz y materia» (rama identidad-luz): cristal, luz y metal
 * sobre la misma narrativa; entre la portada y las líneas entra el Manifiesto.
 *
 * NARRATIVA: un circuito. Entra una idea, recorre la fábrica y sale como algo
 * que es tuyo. La Traza une las paradas en este orden:
 *
 *   Portada ............. la señal de entrada: «Tienes una idea» y el
 *                         enrutador, con Emi vivo sobre El Campo
 *   Qué construimos ..... las cuatro líneas, cada una funcionando
 *   Cómo trabajamos ..... el método en cuatro paradas (antes: Método, Valores
 *                         y Entrega con llaves, tres secciones con un mensaje)
 *   Proyectos ........... los casos publicados
 *   Sin cajas negras .... cómo se hizo esta página y el modo planos
 *   Para empezar ........ diagnóstico y revisión de placa
 *   Laboratorio ......... lo que Ayemi construye por iniciativa propia
 *   Preguntas ........... lo que se pregunta antes de escribir
 *   Es tuyo ............. el claim y la llave: la salida del circuito
 *   Contacto ............ formulario y canales directos
 *
 * QUÉ SALIÓ (auditoría del 21/12/2026, docs/auditoria-contenido-2026-12.md)
 *   · «Tecnologías que dominamos»: 52 logotipos, la mayoría sin un proyecto que
 *     los respalde, y adjetiva la propia capacidad (§1.11).
 *   · Posicionamiento: era texto del manual (§1.7, §1.8) pegado tal cual.
 *   · El catálogo de Emi y el Quiénes somos largo: hablaban de contratos,
 *     facturas y reglas internas. Lo que importa al visitante («empresa
 *     familiar con valores firmes») pasa al cierre.
 *   · Transparencia: no se pintaba (no hay demos publicadas); su idea vive
 *     ahora en «Sin cajas negras».
 *
 * MODO CAPTURA (§6.4 de la 3.0): `?captura=<id>&formato=<4x5|9x16|1x1|og>`
 * deja solo esa sección con la firma, para la fábrica de redes.
 */

const CAPTURABLES = {
  inicio: PortadaViva,
  'que-construimos': BancoLineas,
  'como-trabajamos': RutaMetodo,
  'sin-cajas-negras': SinCajasNegras,
  'es-tuyo': CierreLlave,
};

export const Inicio = () => {
  const { t } = useTranslation();
  const contenedor = useRef(null);
  const captura = useCaptura();

  if (captura && CAPTURABLES[captura.seccion]) {
    const Seccion = CAPTURABLES[captura.seccion];
    return (
      <div className="viva-captura" data-formato={captura.formato}>
        <div className="viva-captura-cuerpo">
          <Seccion />
        </div>
        <footer className="viva-captura-firma">
          <Logotipo tamano={22} />
          <span className="font-mono text-micro text-texto-suave">
            {t('viva.captura.firma')}/#{captura.seccion}
          </span>
        </footer>
      </div>
    );
  }

  return (
    <div ref={contenedor} className="relative">
      <Traza contenedor={contenedor} />
      <PortadaViva />
      <Manifiesto />
      <BancoLineas />
      <RutaMetodo />
      <div data-nodo data-plano={t('viva.planos.notas.proyectos')}>
        <ProyectosDestacados />
      </div>
      <SinCajasNegras />
      <div data-nodo>
        <OfertasEntrada fondo="profundo" />
      </div>
      <div data-nodo>
        <AnticipoLaboratorio />
      </div>
      <PreguntasFrecuentes />
      <CierreLlave />
      <div data-plano={t('viva.planos.notas.contacto')}>
        <Contacto />
      </div>
    </div>
  );
};

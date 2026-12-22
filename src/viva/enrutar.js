/**
 * Enrutador de ideas · propuesta 3.0, §5.7
 *
 * Clasifica una idea escrita en una o dos de las cuatro líneas (§1.9) con
 * palabras clave. No hay modelo de IA, y la página lo dice (§5.7, norma de
 * honestidad): «Emi ordena tu idea con reglas simples».
 *
 * Por qué reglas y no un modelo: la respuesta tiene que ser inmediata, no
 * puede inventar una línea que no existe y no manda la idea a ningún tercero.
 * La idea solo sale del navegador si la persona la envía por WhatsApp.
 *
 * Las raíces van sin acentos y en minúsculas; la idea se normaliza igual.
 * Basta con que una palabra de la idea EMPIECE por la raíz. Las raíces que
 * terminan en `=` exigen la palabra exacta o su plural: «paste» no debe
 * reconocer «pasteles», ni «pos» a «posible».
 */

export const LINEAS = ['plataformas', 'automatizacion', 'integraciones', 'hardware'];

const RAICES = {
  hardware: [
    'placa', 'pcb', 'sensor', 'circuit', 'esp32', 'arduino', 'stm32', 'microcontrol',
    'kicad', 'prototip', 'dispositiv', 'iot=', 'medir', 'mida', 'mide', 'medicion',
    'humedad', 'temperatura', 'motor', 'electronic', 'firmware', 'gerber', 'bateria',
    'led=', 'relevador', 'rele=', 'board', 'device', 'prototype', 'measur', 'humidity',
    'hardware', 'maquina', 'machine', 'invernadero', 'greenhouse', 'riego', 'irrigation',
  ],
  automatizacion: [
    'automat', 'recordator', 'remind', 'program', 'schedul', 'diari', 'daily', 'cada=',
    'every=', 'reporte', 'report', 'alerta', 'alert', 'aviso', 'avisar', 'notific',
    'repetitiv', 'repetit', 'manualmente', 'manually', 'copiar', 'copy=', 'pegar', 'paste=',
    'tarea', 'task', 'enviar', 'envie', 'send=', 'correo', 'email', 'whatsapp', 'respaldo',
    'backup', 'solo=', 'solas=', 'solos=', 'sola=',
  ],
  integraciones: [
    'conect', 'connect', 'integr', 'sincron', 'sync=', 'api=', 'factur', 'invoic', 'banco',
    'bank', 'shopify', 'mercadolibre', 'mercado', 'amazon', 'erp=', 'crm=', 'excel',
    'hoja=', 'sheet', 'spreadsheet', 'import', 'export', 'pasen', 'pase=', 'pasar', 'flow=',
    'contpaq', 'sat=', 'cfdi', 'stripe', 'paypal', 'pago=', 'payment', 'webhook',
  ],
  plataformas: [
    'sistema', 'system', 'plataforma', 'platform', 'app=', 'aplicacion', 'application',
    'panel', 'dashboard', 'tablero', 'inventari', 'inventory', 'cliente', 'customer',
    'pedido', 'order=', 'cita=', 'appointment', 'reserva', 'booking', 'portal', 'web=',
    'pagina', 'sitio', 'website', 'tienda', 'store=', 'punto', 'pos=', 'gestion', 'manage',
    'control', 'seguimiento', 'tracking', 'registro', 'usuarios', 'users=', 'agenda',
  ],
};

/** «Recordatórios» → «recordatorios». */
export const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9ñ\s]/g, ' ');

const coincide = (palabra, raiz) => {
  if (!raiz.endsWith('=')) return palabra.startsWith(raiz);
  const exacta = raiz.slice(0, -1);
  return palabra === exacta || palabra === `${exacta}s` || palabra === `${exacta}es`;
};

/**
 * Devuelve las líneas en orden de puntuación: la primera siempre, la segunda
 * solo si suma al menos el 60 % de la primera. Lista vacía si nada coincide:
 * mejor admitir que no se reconoce que inventar una ruta (§1.10, regla 4).
 */
export function enrutar(idea) {
  const palabras = normalizar(idea).split(/\s+/).filter((p) => p.length > 1);
  if (!palabras.length) return [];

  const puntos = Object.fromEntries(LINEAS.map((l) => [l, 0]));
  for (const palabra of palabras) {
    for (const linea of LINEAS) {
      if (RAICES[linea].some((raiz) => coincide(palabra, raiz))) puntos[linea] += 1;
    }
  }

  const orden = LINEAS.filter((l) => puntos[l] > 0).sort((a, b) => puntos[b] - puntos[a]);
  if (!orden.length) return [];
  const [primera, segunda] = orden;
  return segunda && puntos[segunda] >= puntos[primera] * 0.6 ? [primera, segunda] : [primera];
}

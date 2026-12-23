/**
 * Proyectos en construcción · galería `/proyectos`, sección «En el taller»
 *
 * Lo que todavía no tiene ficha publicada (guía del portafolio, 23/12/2026,
 * docs/reportes/2026-12-23-guia-portafolio.md de publicidadAyemi). Aquí solo
 * va lo que se puede afirmar hoy: qué demuestra y en qué punto está. Ni
 * capturas, ni enlaces a sus demos de staging: cuando un proyecto tenga su
 * ficha publicada, se quita de esta lista y aparece en la galería.
 *
 *   estado  staging ....... la demo ya corre en un entorno de pruebas
 *           construccion .. el código avanza; aún no hay entorno público
 *
 * Las cifras de pruebas salen de las bitácoras de cada repo, revisadas el
 * 23/12/2026 (publicidadAyemi/docs/reportes/2026-12-23-contexto-portafolio-faltantes.md).
 */

export const EN_CURSO = [
  {
    slug: 'api-publica',
    estado: 'staging',
    categoria: 'integraciones',
    piezas: ['OpenAPI', 'OAuth 2.0', 'Cloudflare Workers'],
    textos: {
      es: {
        titulo: 'Una API pública con contrato, llaves y límites',
        resumen:
          'API REST documentada con OpenAPI, acceso con OAuth y límites de uso: la que abrirías para que otros sistemas se conecten al tuyo.',
        dato: '154 pruebas · 37 recorridos e2e',
      },
      en: {
        titulo: 'A public API with a contract, keys and limits',
        resumen:
          'A REST API documented with OpenAPI, OAuth access and rate limits: the one you would open so other systems can connect to yours.',
        dato: '154 tests · 37 e2e runs',
      },
    },
  },
  {
    slug: 'citas-whatsapp',
    estado: 'staging',
    categoria: 'pagos',
    piezas: ['WhatsApp', 'Mercado Pago', 'Recordatorios'],
    textos: {
      es: {
        titulo: 'Reservas con pago y recordatorio por WhatsApp',
        resumen:
          'Tu cliente reserva su horario, paga con Mercado Pago y recibe el recordatorio por WhatsApp.',
        dato: '363 pruebas automatizadas',
      },
      en: {
        titulo: 'Bookings with payment and WhatsApp reminders',
        resumen:
          'Your customer books a time slot, pays with Mercado Pago and gets a WhatsApp reminder.',
        dato: '363 automated tests',
      },
    },
  },
  {
    slug: 'monitor-energia',
    estado: 'construccion',
    categoria: 'hardware',
    piezas: ['ESP32', 'MQTT', 'Panel en tiempo real'],
    textos: {
      es: {
        titulo: 'Un medidor de consumo eléctrico con ESP32',
        resumen:
          'Una placa mide el consumo eléctrico, lo envía por MQTT y un panel lo muestra en tiempo real.',
        dato: 'Firmware, broker y panel listos',
      },
      en: {
        titulo: 'An ESP32 power-consumption meter',
        resumen:
          'A board measures power consumption, sends it over MQTT and a dashboard shows it live.',
        dato: 'Firmware, broker and dashboard done',
      },
    },
  },
  {
    slug: 'facturacion-cfdi',
    estado: 'construccion',
    categoria: 'pagos',
    piezas: ['CFDI 4.0', 'Pagos 2.0', 'PAC de prueba'],
    textos: {
      es: {
        titulo: 'Facturación electrónica CFDI 4.0',
        resumen:
          'Timbrado, cancelación en dos fases y complementos de pago 2.0 contra un PAC de prueba.',
        dato: '740 pruebas · 96 % de cobertura',
      },
      en: {
        titulo: 'Mexican e-invoicing (CFDI 4.0)',
        resumen:
          'Stamping, two-step cancellation and 2.0 payment complements against a test PAC.',
        dato: '740 tests · 96% coverage',
      },
    },
  },
];

/**
 * Textos de la portada viva · propuesta de edición 3.0 (Identidad viva)
 *
 * Voz (§1.10): primero el resultado, cifras antes que adjetivos, nunca se
 * culpa al usuario y se admite lo que no se sabe. Emi habla en segunda
 * persona, dos frases como máximo y sin emojis (§4.6). Emi es masculino.
 *
 * §1.12 (3.0) · IA con criterio: «IA» nunca es un adjetivo de Ayemi. Se dice
 * qué hace y quién responde por ello. El enrutador clasifica con reglas y la
 * página lo dice.
 *
 * Se registran en i18n.js bajo la clave `viva`.
 */

export const es = {
  portada: {
    etiqueta: 'FÁBRICA DE SOFTWARE E INNOVACIÓN',
    tituloSerif: 'Tienes una idea.',
    tituloAntes: 'La convertimos en ',
    tituloAcento: 'algo que funciona',
    tituloDespues: '.',
    descripcion:
      'Software, placas electrónicas y lo que los une. Lo construimos con método y te lo entregamos documentado, probado y a tu nombre.',
    campoAlt:
      'Campo de pistas de circuito por las que viajan pulsos de corriente. Responde al puntero.',
    pista: 'Mueve el puntero sobre el circuito o haz clic para enviar un pulso.',
  },

  // Propuesta 4.0 · Manifiesto: IA con criterio dicho en una frase (§1.12).
  manifiesto: {
    etiqueta: 'CON IA, CON CRITERIO',
    frase:
      'Usamos agentes de IA donde aceleran y personas donde se decide. Así nos movemos rápido sin dejar nada a la suerte: cada decisión queda escrita y la puedes revisar.',
    resaltes: ['donde aceleran', 'donde se decide', 'la puedes revisar'],
  },

  enrutador: {
    etiqueta: 'Cuéntale tu idea a Emi',
    ejemplos: [
      'Un sistema de inventario para mi tienda',
      'Una placa que mida la humedad de mi invernadero',
      'Que mis ventas pasen solas a facturación',
      'Recordatorios de citas por WhatsApp',
    ],
    ejemplosEtiqueta: 'O prueba con una de estas:',
    boton: 'Trazar la ruta',
    trazando: 'Trazando…',
    nota: 'Emi ordena tu idea con reglas simples. La lee una persona antes de responderte.',
    vacia: 'Escribe tu idea en una frase y la trazo.',
    resultadoEtiqueta: 'RUTA TRAZADA',
    lineaLabel: 'La construiría',
    primerPasoLabel: 'Primer paso',
    recibesLabel: 'Te quedaría a tu nombre',
    enviar: 'Enviarla por WhatsApp',
    otra: 'Probar otra idea',
    sinRuta:
      'Con mis reglas no la reconozco, y no voy a adivinar. Mándala igual: una persona la lee y te contesta.',
    mensaje: 'Hola, Ayemi. Mi idea: «{{idea}}». Emi la trazó por: {{lineas}}.',
    mensajeSinRuta: 'Hola, Ayemi. Mi idea: «{{idea}}».',
    y: ' y ',
  },

  emi: {
    saludo: 'Hola. Escríbeme tu idea en una frase y te enseño por dónde empezaríamos.',
    escuchando: 'Te leo. Cuando la tengas, trazo la ruta.',
    procesando: 'Trazando la ruta.',
    listo: 'Listo. Esta es la ruta que te propongo.',
    sinRuta: 'Esta no la reconozco. Una persona sí la va a entender.',
    reposo: 'Aquí sigo, por si se te ocurre algo.',
  },

  lineas: {
    plataformas: {
      nombre: 'Plataformas',
      corto: 'el sistema que tu operación necesita',
      descripcion:
        'El sistema que tu operación necesita y ningún producto de estantería cubre. Se diseña sobre cómo trabajas hoy, no sobre cómo deberías trabajar.',
      entregables: ['Repositorio a tu nombre', 'Pruebas automatizadas', 'Documento de operación'],
      primerPaso: 'Diagnóstico de 30 minutos, sin costo',
    },
    automatizacion: {
      nombre: 'Automatización',
      corto: 'lo repetible, que se haga solo',
      descripcion:
        'Lo que hoy vive en copiar y pegar pasa a ejecutarse solo, con registro de cada ejecución y aviso cuando algo se sale.',
      entregables: ['Tareas programadas', 'Registro de cada ejecución', 'Alertas cuando algo falla'],
      primerPaso: 'Diagnóstico de 30 minutos, sin costo',
    },
    integraciones: {
      nombre: 'Integraciones',
      corto: 'tus sistemas, hablando entre sí',
      descripcion:
        'Facturación, inventario, banco y hoja de cálculo hablando entre sí, sin que nadie teclee dos veces el mismo dato.',
      entregables: ['APIs documentadas', 'Sincronización con reintentos', 'Trazabilidad de cada dato'],
      primerPaso: 'Diagnóstico de 30 minutos, sin costo',
    },
    hardware: {
      nombre: 'Hardware',
      corto: 'la placa que tu idea necesita',
      descripcion:
        'La placa que tu sensor, tu máquina o tu prototipo necesita, diseñada en KiCad y lista para fabricar.',
      entregables: ['Proyecto de KiCad', 'Gerber, BOM y CPL', 'Modelo 3D en STEP'],
      primerPaso: 'Revisión de tu placa o diagnóstico de 30 minutos',
    },
  },

  ruta: {
    etiqueta: 'CÓMO TRABAJAMOS',
    titulo: 'De la idea a tus manos, ',
    acento: 'por un camino escrito',
    tituloDespues: '.',
    entradilla:
      'Cuatro paradas, siempre en el mismo orden. Cada una deja algo que puedes revisar, así que otra persona puede retomar el trabajo sin hacer arqueología.',
    ilustrativo: 'Ilustración del paso',
    pasos: [
      {
        titulo: 'Entender cómo trabajas hoy',
        texto:
          'Antes de proponer nada miramos la operación real: quién toca qué, dónde se rompe y qué archivo no puede faltar.',
        deja: 'Mapa del proceso actual',
      },
      {
        titulo: 'Diseñar con rango',
        texto:
          'Acordamos el alcance con un mínimo, un máximo y los supuestos que sostienen ambos. Lo que queda fuera también se escribe.',
        deja: 'Estimación: mínimo · máximo · supuestos',
      },
      {
        titulo: 'Construir a la vista',
        texto:
          'Código y diseños versionados, con pruebas y entregas cortas. Ves avances funcionando, no capturas de pantalla.',
        deja: 'Un despliegue o un archivo de fabricación por paso',
      },
      {
        titulo: 'Entregar con llaves',
        texto:
          'Se cierra con una sesión técnica y un documento de operación, no con un correo. Desde ahí lo operas, lo cambias y lo heredas sin depender de nosotros.',
        deja: 'Traspaso y documento de operación',
      },
    ],
    mapa: ['Ventas', 'Inventario', 'Factura', 'Hoja de cálculo'],
    rango: { min: 'mínimo', max: 'máximo', supuestos: '3 supuestos escritos' },
    pruebas: ['pruebas', 'revisión', 'despliegue'],
    llaves: ['repositorio', 'infraestructura', 'documentación', 'archivos de fabricación'],
    aTuNombre: 'a tu nombre',
  },

  banco: {
    etiqueta: 'QUÉ CONSTRUIMOS',
    titulo: 'Cuatro líneas. ',
    acento: 'Un solo método',
    tituloDespues: '.',
    entradilla:
      'Si tu idea cruza más de una, no se cotiza por separado: se resuelve como un solo sistema. Aquí están las cuatro, funcionando.',
    tabs: 'Líneas de servicio',
    demoEjemplo: 'Demostración con datos de ejemplo',
    verPcb: 'Ver el servicio de diseño de placas',
    panel: {
      titulo: 'Panel de inventario',
      piezas: 'piezas en almacén',
      pedidos: 'pedidos hoy',
      bajo: 'bajo mínimo',
      actualizado: 'actualizado hace {{s}} s',
    },
    registro: {
      titulo: 'Registro de ejecuciones',
      tareas: [
        'Recordatorio de cita enviado',
        'Reporte diario generado',
        'Copia de seguridad verificada',
        'Inventario conciliado',
      ],
      ok: 'correcto',
    },
    integracion: {
      origen: 'Tienda en línea',
      destino: 'Facturación',
      sincronizados: 'pedidos sincronizados',
      reintentos: 'reintentos',
      pedido: 'Pedido',
      factura: 'Factura',
    },
    placa: {
      vistas: { perspectiva: 'Perspectiva', superior: 'Cara superior', inferior: 'Cara inferior' },
      componentes: 'componentes',
      vias: 'vías',
      reglas: 'ERC y DRC',
      render: 'Render',
      nota: 'Placas del Laboratorio. Diseño completo, con ERC y DRC en 0; aún sin fabricar.',
    },
  },

  vista: {
    etiqueta: 'SIN CAJAS NEGRAS',
    titulo: 'Esta página también ',
    acento: 'se puede revisar',
    tituloDespues: '.',
    entradilla:
      'La hicimos con agentes de IA y con método. Un agente propuso, una persona decidió y cada decisión quedó escrita. Activa los planos y mira por qué cada cosa está donde está.',
    boton: 'Ver los planos',
    botonActivo: 'Ocultar los planos',
    principios: [
      {
        titulo: 'IA donde acelera',
        texto:
          'Agentes que escriben la primera versión, revisan el código y preparan la documentación. Nos dejan entregar en días lo que antes eran semanas.',
      },
      {
        titulo: 'Personas donde se decide',
        texto:
          'El alcance, la arquitectura y lo que se publica lo decide alguien con nombre y responsabilidad. Nada sale sin esa revisión.',
      },
      {
        titulo: 'Todo queda escrito',
        texto:
          'Cada cambio tiene su registro: quién lo propuso, quién lo aprobó y por qué. Es lo mismo que recibes en tu proyecto.',
      },
    ],
  },

  cierre: {
    familia: 'Ayemi es una empresa familiar con valores firmes.',
    claim1: 'Lo construimos.',
    claim2: 'Es tuyo.',
    texto:
      'El repositorio, los archivos de fabricación, la infraestructura y la documentación quedan a tu nombre desde el primer día. Sin cajas negras y sin ataduras.',
    boton: 'Cuéntanos tu idea',
  },

  planos: {
    conmutar: 'Modo planos',
    activar: 'Ver los planos de la página',
    desactivar: 'Ocultar los planos de la página',
    aviso: 'Modo planos activo: cada bloque muestra su registro, la norma que lo justifica y quién lo decidió.',
    notas: {
      portada:
        'Registro expresivo · Luz y materia: aurora, cristal y El Campo (4.0) · Propuso: agente Claude · Decide: Dirección (pendiente)',
      enrutador:
        'Registro funcional · Clasificación por palabras clave, sin modelo de IA (§5.7, 3.0) · Archivo: src/viva/enrutar.js',
      emi: 'Emi vivo: mirada, parpadeo y respiración (§4.9, 3.0) · Ocho expresiones sin cambios (§4.4)',
      ruta: 'La Traza: un solo hilo de arriba abajo (§2.3 bis, 3.0) · Antes: Método + Valores + Entrega, tres secciones con el mismo mensaje',
      banco: 'Rejilla bento de cristal, la luz sigue al puntero (4.0) · Datos de ejemplo rotulados · Placas: renders reales del Laboratorio',
      proyectos: 'Casos publicados desde contenido/proyectos/*.json · Solo fichas con estado «publicado»',
      vista: 'Transparencia (§1.4) · IA con criterio (§1.12, 3.0)',
      cierre: 'Claim (§1.11) · Cobre: la salida del circuito (§3.2, 3.0)',
      contacto: 'Registro funcional · Formulario con Resend; si falla, ofrece un borrador de correo',
    },
  },

  captura: {
    firma: 'ayemi.org',
  },
};

export const en = {
  portada: {
    etiqueta: 'SOFTWARE AND INNOVATION FACTORY',
    tituloSerif: 'You have an idea.',
    tituloAntes: 'We turn it into ',
    tituloAcento: 'something that works',
    tituloDespues: '.',
    descripcion:
      'Software, electronic boards and what connects them. We build it with method and hand it over documented, tested and in your name.',
    campoAlt: 'A field of circuit traces carrying pulses of current. It responds to the pointer.',
    pista: 'Move the pointer over the circuit or click to send a pulse.',
  },

  manifiesto: {
    etiqueta: 'AI, WITH JUDGMENT',
    frase:
      'We use AI agents where they speed things up and people where decisions are made. That is how we move fast without leaving anything to chance: every decision is written down and you can review it.',
    resaltes: ['where they speed things up', 'where decisions are made', 'you can review it'],
  },

  enrutador: {
    etiqueta: 'Tell Emi your idea',
    ejemplos: [
      'An inventory system for my store',
      'A board that measures humidity in my greenhouse',
      'My sales flowing straight into invoicing',
      'Appointment reminders on WhatsApp',
    ],
    ejemplosEtiqueta: 'Or try one of these:',
    boton: 'Trace the route',
    trazando: 'Tracing…',
    nota: 'Emi sorts your idea with simple rules. A person reads it before replying.',
    vacia: 'Write your idea in one sentence and I will trace it.',
    resultadoEtiqueta: 'ROUTE TRACED',
    lineaLabel: 'It would be built by',
    primerPasoLabel: 'First step',
    recibesLabel: 'Yours, in your name',
    enviar: 'Send it on WhatsApp',
    otra: 'Try another idea',
    sinRuta:
      "My rules don't recognize it, and I won't guess. Send it anyway: a person reads it and replies.",
    mensaje: 'Hi, Ayemi. My idea: "{{idea}}". Emi traced it through: {{lineas}}.',
    mensajeSinRuta: 'Hi, Ayemi. My idea: "{{idea}}".',
    y: ' and ',
  },

  emi: {
    saludo: "Hi. Write your idea in one sentence and I'll show you where we'd start.",
    escuchando: "I'm reading. When you're ready, I'll trace the route.",
    procesando: 'Tracing the route.',
    listo: "Done. Here's the route I suggest.",
    sinRuta: "I don't recognize this one. A person will understand it.",
    reposo: "I'm still here, in case something comes to mind.",
  },

  lineas: {
    plataformas: {
      nombre: 'Platforms',
      corto: 'the system your operation needs',
      descripcion:
        "The system your operation needs and no off-the-shelf product covers. Designed around how you work today, not how you're supposed to.",
      entregables: ['Repository in your name', 'Automated tests', 'Operations document'],
      primerPaso: '30-minute assessment, free',
    },
    automatizacion: {
      nombre: 'Automation',
      corto: 'the repetitive, done on its own',
      descripcion:
        'What lives in copy and paste today runs on its own, with a log of every run and an alert when something goes off track.',
      entregables: ['Scheduled tasks', 'A log of every run', 'Alerts when something fails'],
      primerPaso: '30-minute assessment, free',
    },
    integraciones: {
      nombre: 'Integrations',
      corto: 'your systems, talking to each other',
      descripcion:
        'Invoicing, inventory, bank and spreadsheet talking to each other, so nobody types the same data twice.',
      entregables: ['Documented APIs', 'Sync with retries', 'Traceability for every record'],
      primerPaso: '30-minute assessment, free',
    },
    hardware: {
      nombre: 'Hardware',
      corto: 'the board your idea needs',
      descripcion:
        'The board your sensor, machine or prototype needs, designed in KiCad and ready to manufacture.',
      entregables: ['KiCad project', 'Gerber, BOM and CPL', '3D model in STEP'],
      primerPaso: 'Board review or 30-minute assessment',
    },
  },

  ruta: {
    etiqueta: 'HOW WE WORK',
    titulo: 'From idea to your hands, ',
    acento: 'along a written path',
    tituloDespues: '.',
    entradilla:
      'Four stops, always in the same order. Each one leaves something you can review, so someone else can pick the work up without digging.',
    ilustrativo: 'Illustration of the step',
    pasos: [
      {
        titulo: 'Understand how you work today',
        texto:
          'Before proposing anything we look at the real operation: who touches what, where it breaks and which file cannot go missing.',
        deja: 'Map of the current process',
      },
      {
        titulo: 'Design with a range',
        texto:
          'We agree on scope with a minimum, a maximum and the assumptions behind both. What stays out is written down too.',
        deja: 'Estimate: minimum · maximum · assumptions',
      },
      {
        titulo: 'Build in the open',
        texto:
          'Versioned code and designs, with tests and short deliveries. You see progress working, not screenshots.',
        deja: 'One deployment or one fabrication file per step',
      },
      {
        titulo: 'Hand over the keys',
        texto:
          'It closes with a technical session and an operations document, not an email. From there you run it, change it and inherit it without depending on us.',
        deja: 'Handover and operations document',
      },
    ],
    mapa: ['Sales', 'Inventory', 'Invoice', 'Spreadsheet'],
    rango: { min: 'minimum', max: 'maximum', supuestos: '3 written assumptions' },
    pruebas: ['tests', 'review', 'deploy'],
    llaves: ['repository', 'infrastructure', 'documentation', 'fabrication files'],
    aTuNombre: 'in your name',
  },

  banco: {
    etiqueta: 'WHAT WE BUILD',
    titulo: 'Four lines. ',
    acento: 'One method',
    tituloDespues: '.',
    entradilla:
      "If your idea spans more than one, it isn't quoted separately: it's solved as a single system. Here are all four, working.",
    tabs: 'Service lines',
    demoEjemplo: 'Demo with sample data',
    verPcb: 'See the board design service',
    panel: {
      titulo: 'Inventory dashboard',
      piezas: 'items in stock',
      pedidos: 'orders today',
      bajo: 'below minimum',
      actualizado: 'updated {{s}} s ago',
    },
    registro: {
      titulo: 'Run log',
      tareas: [
        'Appointment reminder sent',
        'Daily report generated',
        'Backup verified',
        'Inventory reconciled',
      ],
      ok: 'ok',
    },
    integracion: {
      origen: 'Online store',
      destino: 'Invoicing',
      sincronizados: 'orders synced',
      reintentos: 'retries',
      pedido: 'Order',
      factura: 'Invoice',
    },
    placa: {
      vistas: { perspectiva: 'Perspective', superior: 'Top side', inferior: 'Bottom side' },
      componentes: 'components',
      vias: 'vias',
      reglas: 'ERC and DRC',
      render: 'Render',
      nota: 'Laboratory boards. Design complete, ERC and DRC at 0; not yet manufactured.',
    },
  },

  vista: {
    etiqueta: 'NO BLACK BOXES',
    titulo: 'This page can be ',
    acento: 'reviewed too',
    tituloDespues: '.',
    entradilla:
      'We built it with AI agents and with method. An agent proposed, a person decided, and every decision was written down. Turn on the blueprints and see why everything is where it is.',
    boton: 'Show the blueprints',
    botonActivo: 'Hide the blueprints',
    principios: [
      {
        titulo: 'AI where it speeds things up',
        texto:
          'Agents write the first version, review the code and prepare the documentation. They let us deliver in days what used to take weeks.',
      },
      {
        titulo: 'People where decisions are made',
        texto:
          'Scope, architecture and what gets published are decided by someone with a name and accountability. Nothing ships without that review.',
      },
      {
        titulo: 'Everything is written down',
        texto:
          'Every change has its record: who proposed it, who approved it and why. The same thing you get in your project.',
      },
    ],
  },

  cierre: {
    familia: 'Ayemi is a family company with firm values.',
    claim1: 'We build it.',
    claim2: "It's yours.",
    texto:
      'The repository, fabrication files, infrastructure and documentation are in your name from day one. No black boxes, no strings attached.',
    boton: 'Tell us your idea',
  },

  planos: {
    conmutar: 'Blueprint mode',
    activar: "Show the page's blueprints",
    desactivar: "Hide the page's blueprints",
    aviso: 'Blueprint mode on: each block shows its register, the rule behind it and who decided it.',
    notas: {
      portada:
        'Expressive register · Light and matter: aurora, glass and The Field (4.0) · Proposed by: Claude agent · Decision: Brand direction (pending)',
      enrutador:
        'Functional register · Keyword classification, no AI model (§5.7, 3.0) · File: src/viva/enrutar.js',
      emi: 'Living Emi: gaze, blink and breathing (§4.9, 3.0) · Same eight expressions (§4.4)',
      ruta: 'The Trace: one thread from top to bottom (§2.3 bis, 3.0) · Before: Method + Values + Handover, three sections, one message',
      banco: 'Glass bento grid, light follows the pointer (4.0) · Sample data labeled · Boards: real Laboratory renders',
      proyectos: 'Cases published from contenido/proyectos/*.json · Only cards marked "published"',
      vista: 'Transparency (§1.4) · AI with judgment (§1.12, 3.0)',
      cierre: 'Claim (§1.11) · Copper: the output of the circuit (§3.2, 3.0)',
      contacto: 'Functional register · Form via Resend; if it fails, it offers an email draft',
    },
  },

  captura: {
    firma: 'ayemi.org',
  },
};

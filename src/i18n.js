import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { es as vivaEs, en as vivaEn } from './viva/textos';

/**
 * Diccionarios de la interfaz
 * Manual de Identidad Corporativa Ayemi · Edición 2.2 · §1.10 y §1.11
 *
 * TONO DE VOZ (§1.10). Cuatro reglas, iguales en una propuesta, en un mensaje
 * de error y en una publicación:
 *   1. Primero el resultado, después el método.
 *   2. Cifras concretas antes que adjetivos.
 *   3. Nunca se culpa al usuario.
 *   4. Se admite lo que no se sabe.
 *
 * REGISTRO (§1.10). En interfaz de producto el registro es directo y breve, en
 * segunda persona del singular. NORMA: se trata de tú al usuario. Nunca
 * «usted» en interfaz, nunca «vos» ni regionalismos que estrechen la audiencia.
 *
 * §1.1 · Ayemi es una empresa familiar con valores firmes, no una marca
 * personal. La voz es primera del plural o segunda del singular, nunca primera
 * del singular (salvo Emi, que habla en primera: «te ayudo», §4.6).
 *
 * LÉXICO RETIRADO (§1.11): «solución», «innovador», «disruptivo», «cliente
 * potencial», «levantar requerimientos», «recurso» por personas, «sinergia»,
 * «ecosistema», «holístico». Tampoco se adjetiva la propia capacidad.
 *
 * NORMA (§1.11, política de idioma). El lema «Ingeniería que fluye» no se
 * traduce: es un elemento verbal fijo y vive en `marca/verbales.js`. Solo se
 * traducen el descriptor («Software and innovation factory»), el claim («We
 * build it. It's yours.») y el respaldo («por Ayemi» → «by Ayemi»).
 */

const es = {
  controles: {
    inicio: 'Ayemi · ir al inicio',
    navegacion: 'Secciones',
    preferencias: 'Preferencias del sitio',
    saltarContenido: 'Saltar al contenido',
    tema: 'Cambiar tema',
    temaClaro: 'Cambiar a tema claro',
    temaOscuro: 'Cambiar a tema oscuro',
    idioma: 'Cambiar idioma',
    abrirMenu: 'Abrir el menú de secciones',
    anterior: 'Categoría anterior',
    siguiente: 'Categoría siguiente',
    cerrar: 'Cerrar',
  },

  nav: {
    queConstruimos: 'Qué construimos',
    comoTrabajamos: 'Cómo trabajamos',
    laboratorio: 'Laboratorio',
    proyectos: 'Proyectos',
    contacto: 'Contacto',
  },

  // ── Portada · §1.6 y §1.8 ───────────────────────────────────────────────
  hero: {
    etiqueta: 'FÁBRICA DE SOFTWARE E INNOVACIÓN',
    tituloAntes: 'Tienes una idea. La convertimos en ',
    tituloAcento: 'algo que funciona',
    tituloDespues: '.',
    descripcion:
      'Software, placas electrónicas e integraciones a la medida. Lo construimos con método y te lo entregamos documentado, probado y a tu nombre.',
    botonPrimario: 'Ver proyectos',
    botonSecundario: 'Cuéntanos tu idea',

    /* Medios del hero (HeroProyectos). Rotan solas, así que llevan un control
       para detenerlas (WCAG 2.2.2). */
    pausarCapturas: 'Pausar las capturas',
    reanudarCapturas: 'Reanudar las capturas',

    /* Voz de Emi · §7. Segunda persona, dos frases, sin emojis. El contrato
       propone «Hola. ¿Empezamos por tu primer proceso?» como ejemplo de
       bienvenida; aquí se adapta a un portafolio, donde lo que se recorre es
       el sitio y no un producto. */
    emiSaludo:
      'Hola, soy Emi. Te acompaño mientras recorres lo que construimos y cómo lo hacemos.',
    emiPie: 'te guío sección por sección',

    panelEtiqueta: 'QUÉ RECIBES',
    pruebas: {
      llavesTitulo: 'Entrega con llaves',
      llavesTexto:
        'El repositorio, los archivos de fabricación (KiCad, Gerber, BOM, CPL), la infraestructura y la documentación quedan a tu nombre desde el primer día.',
      rangoTitulo: 'Estimaciones con rango',
      rangoTexto:
        'Un mínimo, un máximo y los supuestos que sostienen ambos. Nunca una cifra suelta.',
      traspasoTitulo: 'Traspaso incluido',
      traspasoTexto:
        'Cada proyecto cierra con una sesión de entrega técnica y un documento de operación.',
    },
    datoEstado: 'entrega',
    datoValor: 'documentada · probada · operable',
  },

  // ── Líneas de servicio · §1.9 ───────────────────────────────────────────
  servicios: {
    etiqueta: 'QUÉ CONSTRUIMOS',
    titulo: 'Software, hardware o ',
    acento: 'ambos',
    tituloDespues: ', en cuatro líneas.',
    entradilla:
      'Todo se firma Ayemi. Las líneas describen el tipo de trabajo, no son marcas distintas.',
    guiaEmi:
      'Si no sabes en cuál encaja lo tuyo, empieza por la que más se parezca. Lo afinamos al hablar.',

    lineas: {
      plataformas: {
        nombre: 'Plataformas',
        descripcion:
          'El sistema que tu idea o tu operación necesitan y que ningún producto de estantería cubre. Se diseña sobre lo que quieres construir o sobre cómo trabajan hoy, no sobre cómo debería ser.',
        entregables: [
          'Repositorio a tu nombre',
          'Documentación de operación',
          'Pruebas automatizadas',
          'Sesión de entrega técnica',
        ],
      },
      automatizacion: {
        nombre: 'Automatización',
        descripcion:
          'Lo repetible deja de ocupar personas. Los procesos que hoy viven en copiar y pegar pasan a ejecutarse solos y a avisar cuando algo se sale.',
        entregables: [
          'Tareas programadas',
          'Alertas cuando algo falla',
          'Registro de cada ejecución',
          'Vuelta atrás documentada',
        ],
      },
      integraciones: {
        nombre: 'Integraciones',
        descripcion:
          'Los sistemas que ya usas dejan de estar sueltos. Facturación, inventario, banco y tienda hablando entre sí sin que nadie teclee dos veces.',
        entregables: [
          'APIs documentadas',
          'Sincronización programada',
          'Control de errores y reintentos',
          'Trazabilidad de cada dato',
        ],
      },
      hardware: {
        nombre: 'Hardware',
        descripcion:
          'La placa que tu sensor, tu máquina o tu prototipo necesita, diseñada en KiCad y lista para fabricar en JLCPCB. Con el proyecto completo a tu nombre.',
        entregables: [
          'Esquemático y PCB en KiCad',
          'Gerber, BOM y CPL',
          'Modelo 3D en STEP',
          'Pedido de fabricación',
        ],
        enlace: 'Ver diseño de PCBs',
      },
    },

    nota: 'Las cuatro líneas comparten método, equipo y firma. Si tu proyecto cruza más de una, no se cotiza por separado: se resuelve como un solo sistema.',
  },

  // ── Diseño de PCBs · servicio-pcb ───────────────────────────────────────
  pcb: {
    whatsapp:
      'Hola, quiero cotizar el diseño de una PCB. Esto es lo que necesito que haga la placa:',

    portada: {
      etiqueta: 'DISEÑO DE PCBS',
      titulo: 'De la idea a la placa ',
      acento: 'fabricada',
      tituloDespues: '.',
      entradilla:
        'Diseñamos tu circuito en KiCad y te entregamos todo lo que la fábrica pide: Gerber, BOM y posiciones de montaje. Tú decides si hacemos el pedido o lo haces con tu cuenta.',
      primario: 'Cotiza tu placa',
      secundario: 'Ver el proceso',
    },

    entregables: {
      etiqueta: 'LO QUE RECIBES',
      titulo: 'Archivos ',
      acento: 'tuyos',
      tituloDespues: ', listos para fabricar.',
      entradilla:
        'Abren en KiCad, sin licencias de por medio. Si mañana quieres cambiar algo, no dependes de nosotros.',
      lista: [
        'Esquemático en PDF y en KiCad',
        'PCB editable en KiCad',
        'Gerber y archivos de taladro',
        'BOM con cantidades y encapsulados',
        'CPL con la posición de cada componente',
        'Modelo 3D en STEP para tu gabinete',
        'Reporte de ERC y DRC',
      ],
    },

    proceso: {
      etiqueta: 'EL PROCESO',
      titulo: 'Seis pasos, y cada uno deja algo en ',
      acento: 'tus manos',
      tituloDespues: '.',
      entradilla:
        'Cada paso termina con un archivo que puedes revisar. Si algo no cuadra, se corrige ahí, no cuando la placa ya llegó de la fábrica.',
      guiaEmi:
        'Al cerrar cada paso te mandamos lo que se hizo. Así nada te toma por sorpresa.',
      pasos: {
        requisitos: {
          titulo: 'Requisitos',
          texto:
            'Partimos de lo que la placa debe hacer, no de un esquemático. Si algo no cuadra, lo decimos antes de dibujar una sola línea.',
          rotulo: 'LO QUE TE PREGUNTAMOS',
          puntos: [
            'Qué mide, controla o comunica',
            'Cómo se alimenta',
            'Dónde va a vivir: gabinete, temperatura, ruido',
            'Conectores y tamaño máximo',
            'Cuántas piezas y con qué presupuesto',
          ],
        },
        esquematico: {
          titulo: 'Esquemático',
          texto:
            'El circuito se ordena por hojas: alimentación, microcontrolador, comunicaciones y sensores. Cada componente se elige con existencias reales en el proveedor.',
          rotulo: 'AL CERRAR EL PASO RECIBES',
          puntos: [
            'Esquemático en PDF para revisar',
            'Lista preliminar de componentes, con existencias',
            'Las dudas abiertas, por escrito',
          ],
        },
        ruteo: {
          titulo: 'Ruteo',
          texto:
            'Se colocan los componentes y se trazan las pistas, con los planos de tierra y las reglas de la fábrica cargadas desde el primer momento.',
          rotulo: 'AL CERRAR EL PASO RECIBES',
          puntos: [
            'Vista 3D de la placa para validar medidas',
            'Posición de conectores y orificios de montaje',
            'Modelo STEP para probarlo en tu gabinete',
          ],
        },
        verificacion: {
          titulo: 'Verificación',
          texto:
            'Antes de fabricar, KiCad revisa el circuito (ERC) y la placa (DRC) contra las reglas de la fábrica. No se envía nada con errores.',
          rotulo: 'AL CERRAR EL PASO RECIBES',
          puntos: [
            'Reporte de ERC sin errores',
            'Reporte de DRC contra las reglas de la fábrica',
            'Lo que se revisó a mano, en una lista',
          ],
        },
        archivos: {
          titulo: 'Archivos de fabricación',
          texto:
            'Lo que la fábrica necesita para producir y ensamblar: un Gerber por capa, los taladros, la lista de materiales y la posición de cada pieza.',
          rotulo: 'AL CERRAR EL PASO RECIBES',
          puntos: [
            'Gerber por capa y archivos de taladro',
            'BOM con cantidades y encapsulados',
            'CPL con la posición de cada componente',
            'Proyecto de KiCad completo y editable',
          ],
        },
        fabricacion: {
          titulo: 'Fabricación',
          texto:
            'Subimos los archivos a JLCPCB, revisamos la vista previa de cada capa y confirmamos el ensamble. Si prefieres pedirla tú, te acompañamos en el pedido.',
          rotulo: 'AL CERRAR EL PASO RECIBES',
          puntos: [
            'Vista previa de cada capa antes de pagar',
            'Cotización de fabricación y ensamble',
            'Seguimiento del pedido hasta la entrega',
          ],
        },
      },
    },

    placas: {
      etiqueta: 'PLACAS PROPIAS',
      titulo: 'Tres placas, tres ',
      acento: 'microcontroladores',
      tituloDespues: '.',
      entradilla:
        'Una placa por familia de microcontrolador. Cada ficha dice en qué punto está, y mientras no haya diseño publicado no mostramos cifras.',
      preparado: 'Espacio preparado. Todavía no hay diseño publicado.',
      vistas: {
        control: 'Vista de la placa',
        perspectiva: 'Perspectiva',
        superior: 'Superior',
        inferior: 'Inferior',
      },
      ficha: {
        medidas: 'Medidas',
        capas: 'Capas',
        componentes: 'Piezas',
        vias: 'Vías',
      },
      alt: 'Render 3D de {{nombre}}, vista {{vista}}.',
      repositorio: 'Ver el diseño en GitHub',
      /* §1.9 · Respaldo en microetiqueta. En inglés, «BY AYEMI» (§1.11). */
      respaldo: 'POR AYEMI',
      estados: {
        rotulo: 'ESTADO',
        disenoCompleto: 'Diseño completo · ERC y DRC en 0',
        disenoVerificado: 'Diseño verificado · listo para fabricar',
        fabricadoProbado: 'Fabricada y probada',
        alcanzado: '(alcanzado)',
        pendiente: '(pendiente)',
      },
      lista: {
        atmega328p: {
          nombre: 'Chispa por Ayemi',
          producto: 'Chispa',
          descripcion:
            'ATmega328P para aprender a programar de 10 a 15 años: luces, botones, sonido y sensores ya montados, sin cables.',
        },
        esp32: {
          nombre: 'Enlace por Ayemi',
          producto: 'Enlace',
          descripcion:
            'ESP32 con WiFi para secundaria y prepa: mide temperatura y humedad y se controla desde el celular.',
        },
        stm32: {
          nombre: 'Impulso por Ayemi',
          producto: 'Impulso',
          descripcion:
            'STM32 de 32 bits para la universidad: USB nativo, depuración por SWD, sensor de movimiento y microSD.',
        },
      },
    },

    preguntas: {
      etiqueta: 'PREGUNTAS FRECUENTES',
      titulo: 'Antes de ',
      acento: 'cotizar',
      tituloDespues: '.',
      lista: [
        {
          p: '¿Necesito llegar con el esquemático?',
          r: 'No. Basta con que nos digas qué debe hacer la placa, dónde va a vivir y cómo se alimenta. El esquemático lo hacemos nosotros.',
        },
        {
          p: '¿Quién fabrica la placa?',
          r: 'Trabajamos con JLCPCB. Podemos hacer el pedido por ti o entregarte los archivos listos para que lo hagas con tu cuenta.',
        },
        {
          p: '¿Los archivos son míos?',
          r: 'Sí. Recibes el proyecto completo de KiCad, editable y sin licencias, además de los archivos de fabricación.',
        },
        {
          p: '¿Cuánto tarda?',
          r: 'Depende de la complejidad de la placa. Te damos una fecha concreta al cotizar; la fabricación en JLCPCB suma su propio plazo de producción y envío.',
        },
      ],
    },

    cierre: {
      etiqueta: 'COTIZA TU PLACA',
      titulo: 'Cuéntanos qué debe ',
      acento: 'hacer',
      tituloDespues: ' tu placa.',
      guiaEmi: 'Para empezar basta una foto de tu prototipo o un dibujo a mano.',
      whatsapp: 'Escríbenos por WhatsApp',
      correo: 'O por correo:',
    },
  },

  // ── Método · §1.4 y §1.6 ────────────────────────────────────────────────
  metodo: {
    etiqueta: 'CÓMO TRABAJAMOS',
    titulo: 'El orden es anterior al ',
    acento: 'talento',
    tituloDespues: '.',
    entradilla:
      'Hay una manera de hacer las cosas y está escrita. Eso es lo que permite que otra persona retome el trabajo sin hacer arqueología.',
    guiaEmi:
      'Cuatro pasos, y cada uno deja algo en tus manos. Abajo está la comparación con las otras opciones.',

    pasos: {
      entender: {
        titulo: 'Entender qué quieres construir',
        texto:
          'Antes de proponer nada se mira lo que hay: tu idea, el prototipo que ya existe o cómo trabajan hoy. Qué debe hacer, dónde se rompe y qué archivo no puede faltar.',
        entrega: 'Requisitos por escrito',
      },
      disenar: {
        titulo: 'Diseñar el sistema',
        texto:
          'Se acuerda el alcance con un mínimo, un máximo y los supuestos que sostienen ambos. Lo que queda fuera también se escribe.',
        entrega: 'Alcance con rango y supuestos',
      },
      construir: {
        titulo: 'Construir con método',
        texto:
          'Código y diseños versionados, con pruebas y entregas cortas: un despliegue o un archivo de fabricación por paso. Ves avances funcionando, no capturas de pantalla.',
        entrega: 'Entregas parciales revisables',
      },
      entregar: {
        titulo: 'Entregar con llaves',
        texto:
          'El repositorio, los archivos de fabricación, la infraestructura y la documentación quedan a tu nombre. Se cierra con una sesión técnica, no con un correo.',
        entrega: 'Traspaso y documento de operación',
      },
    },
  },

  // ── Trabajos entregados: líneas, fichas y enlaces ───────────────────────
  trabajos: {
    estados: {
      entregada: 'Entregada',
      'en-curso': 'En línea',
    },

    lineas: {
      pcb: {
        nombre: 'Esquemáticos y PCB',
        descripcion:
          'Del esquema al archivo de fabricación. Placas ruteadas para que se puedan producir, medir y reparar, no solo para que funcionen en el prototipo.',
      },
      circuitos: {
        nombre: 'Circuitos eléctricos',
        descripcion:
          'Diagramas de potencia y control, tableros y protecciones. Lo que hace que una máquina arranque sin que nadie tenga que adivinar el cableado.',
      },
      firmware: {
        nombre: 'Firmware',
        descripcion:
          'Programas para microcontroladores: lectura de sensores, buses industriales y control en tiempo real. Con el código versionado, no en el portátil de alguien.',
      },
      cad: {
        nombre: '3D y CAD',
        descripcion:
          'Dibujo asistido, piezas mecánicas y carcasas listas para imprimir o mecanizar. Con medidas, tolerancias y plano.',
      },
      interfaces: {
        nombre: 'Interfaces',
        descripcion:
          'Aplicaciones y componentes con los que se opera un sistema todos los días. Pensados para quien los usa ocho horas, no para la captura de pantalla.',
      },
      landings: {
        nombre: 'Landings',
        descripcion:
          'Sitios de presentación que cargan rápido, se encuentran y explican una oferta sin hacer perder el tiempo a nadie.',
      },
      paneles: {
        nombre: 'Paneles de control',
        descripcion:
          'Donde se ve el estado real de la operación: inventario, sensores, avance, alertas. Un dato por pantalla, no un tablero de adornos.',
      },
      tiendas: {
        nombre: 'Tiendas',
        descripcion:
          'Comercio en línea conectado al inventario y a la facturación que ya existen, para que vender no obligue a capturar dos veces.',
      },
    },

    enlaces: {
      demo: 'Ver en vivo',
      repositorio: 'Repositorio',
      caso: 'Caso de estudio',
      esquematico: 'Esquemático',
      render: 'Render',
      gerbers: 'Fabricación',
      ficha: 'Ficha técnica',
      video: 'Vídeo',
    },

    ficha: {
      volver: 'Volver a Casos',
      medidas: 'MEDIDAS',
      pila: 'PILA TÉCNICA',
      arquitectura: 'CÓMO ESTÁ HECHA',
      servicio: 'SERVICIO',
      incluye: 'Qué incluye',
      linea: 'Línea',
      anio: 'Año',
      estado: 'Estado',
      sector: 'Sector',
      cliente: 'Cliente',
      aporte: 'Aporte de Ayemi',
      anterior: 'Anterior',
      siguiente: 'Siguiente',
      masDeLaLinea: 'Más piezas de esta línea',
      sinEnlacesTitulo: 'Todavía no hay enlaces públicos',
      sinEnlacesTexto:
        'Esta pieza es de un cliente y aún no hay autorización para publicar el repositorio ni una demostración. Si te interesa el detalle técnico, pídelo y lo revisamos.',

      /* Marcas ajenas. Dice tres cosas y ninguna sobra: que la marca es
         independiente, qué hizo Ayemi, y que nombrarla no implica respaldo.
         Sin esto, una ficha de trabajo para terceros se lee como producto
         propio. */
      atribucionTitulo: '{{cliente}} es una marca independiente',
      atribucionTexto:
        '{{cliente}} no forma parte de Ayemi ni Ayemi de {{cliente}}. Esta pieza es trabajo que Ayemi hizo para ellos como proveedor de desarrollo; el producto, la marca y los datos son suyos. Aparece aquí como referencia de trabajo, no como respaldo, alianza ni recomendación por su parte. Las marcas y nombres comerciales pertenecen a sus titulares.',

      cierre:
        '¿Tienes algo parecido? Cuéntanos tu idea o qué se rompe hoy.',
      cierreBoton: 'Hablemos de tu caso',
    },
  },

  noEncontrada: {
    titulo: 'Esta página no está.',
    texto:
      'La dirección no corresponde a nada publicado. Puede que el enlace haya cambiado.',
    /* Voz de Emi. Nunca culpa al usuario (§10, regla 3). */
    emi: 'No es nada que hayas hecho mal. Te dejo por dónde seguir.',
    inicio: 'Ir al inicio',
    laboratorio: 'Ver el Laboratorio',
    secciones: 'POR DÓNDE SEGUIR',
  },

  // ── Emi · §4 del manual 2.2 ─────────────────────────────────────────────
  /* NORMA (§4.1, 2.2). Emi es masculino: «el asistente», «Emi está atento»,
     «lo acompaña». En inglés, «he». El origen de su nombre no se explica en
     público (§1.1). */
  emi: {
    etiqueta: 'QUIÉN TE ACOMPAÑA',
    titulo: 'Emi',
    quienEs:
      'Emi es un asistente: la parte de Ayemi que habla contigo cuando necesitas ayuda. Acompaña, avisa, celebra y explica; no cotiza ni firma.',
    nucleo:
      'Su antena remata en El Núcleo, el mismo círculo cian que corona la «i» del logotipo. Ese detalle es lo que lo hace pertenecer al sistema y no ser un dibujo suelto.',

    lasExpresiones: 'LAS OCHO EXPRESIONES',
    lasPoses: 'LAS CUATRO POSES',
    cuando: 'CUÁNDO SE USA',
    diria: 'QUÉ DIRÍA',
    retratoAlt: 'Emi con expresión {{expresion}}',

    expresiones: {
      feliz: {
        nombre: 'Feliz',
        cuando: 'Por defecto. Bienvenida, éxito general, alta de usuario.',
        dice: 'Hola. ¿Empezamos por tu primer proceso?',
      },
      atento: {
        nombre: 'Atento',
        cuando: 'Escuchando. Formularios, chat, preguntas.',
        dice: 'Te leo. Cuéntame qué necesitas.',
      },
      procesando: {
        nombre: 'Procesando',
        cuando: 'Carga, despliegue en curso, cálculo.',
        dice: 'Preparando tu panel.',
      },
      celebrando: {
        nombre: 'Celebrando',
        cuando: 'Despliegue correcto, hito, pago confirmado.',
        dice: 'Listo. Tu proceso quedó guardado.',
      },
      alerta: {
        nombre: 'Alerta',
        cuando: 'Advertencia recuperable. Cuota, confirmación requerida.',
        dice: 'Te quedan dos envíos este mes. Puedes ampliar cuando quieras.',
      },
      error: {
        nombre: 'Error',
        cuando: 'Fallo bloqueante. Conexión perdida, build roto.',
        dice: 'Algo falló de nuestro lado. Ya lo estamos revisando.',
      },
      vacio: {
        nombre: 'Vacío',
        cuando: 'Sin resultados, bandeja limpia, página no encontrada.',
        dice: 'Aquí no hay nada todavía.',
      },
      reposo: {
        nombre: 'Reposo',
        cuando: 'Inactividad, sesión en pausa.',
        dice: 'Sigo aquí cuando quieras retomar.',
      },
    },

    poses: {
      flotando: 'Flotando',
      saludando: 'Saludando',
      senalando: 'Señalando',
      celebrando: 'Celebrando',
    },

    dondeSi: 'Dónde sí',
    dondeNo: 'Dónde no',
    donde: {
      si: [
        'Estados vacíos, carga, éxito y error',
        'Chat y centro de ayuda',
        'Onboarding y tutoriales',
        'Documentación de producto',
        'Redes y comunidad',
        'Páginas de estado y de error',
        'Anuncios y piezas sin precio',
      ],
      no: [
        'Contratos y anexos legales',
        'Facturas y cotizaciones',
        'Propuestas técnicas y económicas',
        'Papelería corporativa',
        'Firma de correo',
        'Comunicación de incidente grave',
        'Anuncios y piezas con precio',
      ],
    },

    nota: 'En este sitio Emi hace las dos cosas que le corresponden: te da la bienvenida y te conduce por cada sección, y está atento en los estados en los que algo falta, algo carga o algo sale bien. Lo que nunca hace es firmar: la firma es el logotipo, no él.',
  },

  // ── Capacidad técnica ───────────────────────────────────────────────────
  stack: {
    etiqueta: 'CAPACIDAD TÉCNICA',
    tituloAntes: 'Tecnologías que ',
    tituloAcento: 'dominamos',
    subtitulo:
      'Desde el firmware y los protocolos industriales hasta el despliegue en la nube. Cada pieza está elegida porque después hay que sostenerla.',
    guiaEmi:
      'Cambia de categoría con las flechas. Si pasas el puntero sobre el sistema, se detiene para que puedas leerlo.',
    contador: '{{count}} tecnologías',
    contadorPosicion: '{{actual}} de {{total}}',
    pista: 'Toca un nodo para ver el detalle',
    categorias: {
      frontend: 'Interfaz',
      backend: 'Servicios y APIs',
      datos: 'Bases de datos',
      nube: 'Nube y despliegue',
      embebido: 'Embebido e IoT',
      electronica: 'Electrónica',
      cad: 'Diseño 3D y CAD',
    },
  },

  // ── Posicionamiento · §1.7 y §1.8 ───────────────────────────────────────
  posicionamiento: {
    etiqueta: 'CÓMO TRABAJAMOS',
    titulo: 'Frente a las ',
    acento: 'alternativas',
    tituloDespues: '.',

    guiaEmi:
      'Aquí está la comparación sin adornos. Si te reconoces en alguno de los cuatro perfiles de abajo, encajas.',

    declaracion:
      'Para quien tiene una idea o un problema y quiere dar el siguiente paso, Ayemi es la fábrica de software e innovación que lo construye en software, hardware o ambos y te lo entrega como tuyo, porque trabaja con método de ingeniería y explica cada decisión.',

    frenteTitulo: 'Por qué Ayemi y no otra opción',
    frente: {
      freelance: {
        quien: 'Frente al freelance',
        ventaja:
          'Ayemi tiene método y continuidad. El proyecto no depende de la agenda ni de la memoria de una sola persona.',
      },
      agencia: {
        quien: 'Frente a la agencia grande',
        ventaja:
          'Trato directo y sin sobreprecio de estructura. Hablas con quien construye, no con quien reenvía.',
      },
      estanteria: {
        quien: 'Frente al producto de estantería',
        ventaja:
          'Sea software o tarjeta de desarrollo, Ayemi se ajusta al caso real y te deja los archivos para seguir sin nosotros.',
      },
    },

    publicoTitulo: 'A quién le sirve esto',
    publicoEntradilla:
      'Van de quien no programa a quien lee un esquemático. El qué y el para qué se dicen en tu idioma; el cómo queda verificable (archivos, cifras, repositorio) para quien quiera revisarlo.',
    queLeDuele: 'QUÉ LE DUELE',
    queEspera: 'QUÉ ESPERA',

    publico: {
      emprendedores: {
        quien: 'Emprendedores',
        es: 'Tienen una idea y necesitan el primer prototipo funcional sin perder la propiedad de lo construido.',
        duele:
          'Una idea sin prototipo no se puede mostrar ni probar, y quien la construye suele quedarse con los archivos.',
        espera: 'Una ruta clara de idea a prototipo, con archivos suyos.',
      },
      pymes: {
        quien: 'Pymes',
        es: 'Empresas con operación propia que quieren dejar de hacer a mano lo repetible o lanzar algo nuevo.',
        duele:
          'Todo depende de una persona y de un archivo que nadie más entiende.',
        espera: 'Que alguien convierta eso en un sistema y se lo explique.',
      },
      makers: {
        quien: 'Makers y estudiantes',
        es: 'Construyen y aprenden.',
        duele:
          'Placas cerradas, documentación escasa y cables sueltos para aprender lo básico.',
        espera: 'Diseños abiertos, documentación y placas para aprender sin cables.',
      },
      equipos: {
        quien: 'Equipos dentro de empresas',
        es: 'Áreas de operación, ingeniería o innovación que necesitan un prototipo, una herramienta o una placa que su área de sistemas no prioriza.',
        duele: 'Necesitan algo puntual y no tienen quien lo construya dentro.',
        espera:
          'Un proveedor ágil que no los obligue a pelear presupuesto interno.',
      },
    },
  },

  // ── Quiénes somos · §1.1, §1.2 y §1.4 del manual 2.2 ────────────────────
  /* NORMA (§1.1). En público Ayemi se presenta como empresa familiar con
     valores firmes. No se explica la composición del nombre ni se citan
     nombres de personas. */
  quienes: {
    etiqueta: 'QUIÉNES SOMOS',
    titulo: 'Una empresa familiar con ',
    acento: 'valores firmes',
    tituloDespues: '.',
    entradilla:
      'Ayemi no es una marca personal. Está hecha para crecer, sumar gente y seguir cuando cambien las personas.',
    guiaEmi:
      'Cada valor dice cómo se comprueba, así no tienes que creernos. Más abajo te cuento quién soy.',
    manifiesto: 'Partes distintas que desembocan en una sola obra.',
    manifiestoNota: 'Ayemi habla de confluencia, de corriente y de flujo.',
    propositoEtiqueta: 'PROPÓSITO',
    proposito:
      'Llevar una idea o un problema al siguiente paso con software, hardware o ambos, y dejarlo construido, documentado y en manos de quien lo pidió.',
    valoresTitulo: 'Cuatro valores, cuatro comprobaciones',
    valoresEntradilla:
      'Un valor que no se puede verificar no es un valor: es un adorno. Estos son los cuatro y cómo se comprueba cada uno.',
    comoSeComprueba: 'CÓMO SE COMPRUEBA',

    valores: {
      metodo: {
        nombre: 'Método',
        significa:
          'El orden es anterior al talento. Hay una manera de hacer las cosas y está escrita.',
        comprueba:
          'Código y diseños versionados (repositorio, proyecto de KiCad), documentados y verificados: pruebas en software, ERC y DRC en 0 en placas. Cualquiera puede retomarlos.',
      },
      transparencia: {
        nombre: 'Transparencia',
        significa:
          'Se dicen los tiempos, los costos y los riesgos reales, también cuando incomodan.',
        comprueba:
          'Estimaciones con rango y supuestos explícitos. Los cambios de alcance se escriben.',
      },
      flujo: {
        nombre: 'Flujo',
        significa:
          'El valor está en que las cosas avancen sin fricción, no en que se vean complejas.',
        comprueba:
          'Automatización de lo repetible. Entregas cortas y revisables: un despliegue o un archivo de fabricación por paso.',
      },
      permanencia: {
        nombre: 'Permanencia',
        significa:
          'Se construye para que siga funcionando cuando ya no estemos mirándolo.',
        comprueba:
          'Sin dependencias exóticas. Documentación de entrega. Traspaso posible.',
      },
    },
  },

  // ── Contacto · §5.3, §5.4 y §1.10 ───────────────────────────────────────
  contacto: {
    etiqueta: 'CONTACTO',
    titulo: 'Cuéntanos qué quieres ',
    acento: 'construir',
    tituloDespues: '.',
    entradilla:
      'No hace falta que traigas nada diseñado. Con que describas tu idea, o cómo trabajan hoy y qué se rompe, hay material para empezar.',
    guiaEmi:
      'Te leo. Con dos líneas sobre tu idea o tu problema es suficiente.',

    campos: {
      nombre: 'Nombre',
      correo: 'Correo',
      empresa: 'Empresa',
      empresaAyuda: 'Opcional. Ayuda a entender el contexto del proyecto.',
      mensaje: 'Qué necesitas',
      mensajeAyuda:
        'Qué quieres construir o qué problema quieres resolver, y para quién.',
    },

    /* §1.10, regla 3 · Cada mensaje dice qué falta, nunca quién se equivocó. */
    errores: {
      nombreFalta: 'Falta tu nombre para saber cómo dirigirnos a ti.',
      correoFalta: 'Falta el correo. Es la vía por la que llega la respuesta.',
      correoSinArroba: 'Ese correo no lleva arroba. Revisa que esté completo.',
      correoSinDominio:
        'Falta el dominio después de la arroba, por ejemplo .com o .mx.',
      mensajeFalta:
        'Falta el mensaje. Con dos líneas sobre tu idea es suficiente.',
      mensajeCorto:
        'Con {{faltan}} caracteres más hay contexto suficiente para responder algo útil.',
    },

    enviar: 'Enviar mensaje',
    enviando: 'Enviando',

    /* Voz de Emi: máximo dos frases, sin emojis. */
    enviandoTitulo: 'Enviando tu mensaje',
    enviandoEmi: 'Un momento, lo estoy mandando.',

    exitoTitulo: 'Mensaje recibido',
    exitoTexto:
      'Respondemos en un día hábil. Si es urgente, el correo directo está al lado.',

    /* §1.10, regla 4 · Se dice que no hay servicio de envío conectado. */
    borradorTitulo: 'Se abrió un borrador en tu correo',
    borradorTexto:
      'Este sitio todavía no tiene un servicio de envío conectado, así que no damos por enviado algo que no salió: el mensaje se preparó en tu cliente de correo con los datos ya escritos. Solo falta que lo mandes.',
    borradorAsunto: 'Proyecto · {{nombre}}',

    falloTitulo: 'El envío no salió',
    falloTexto:
      'El servicio de envío no respondió y no queremos dar por bueno algo que no llegó.',
    falloAccion: 'Abrir un borrador de correo',

    revisaTitulo: 'Faltan algunos datos',
    revisaTexto:
      'Los campos marcados indican qué falta. Nada de lo que escribiste se perdió.',

    directoTitulo: 'Vía directa',
    directoTexto: 'Si prefieres saltarte el formulario.',
    canales: {
      correo: 'Correo',
      mensaje: 'Mensaje directo',
    },
    sinCanales:
      'Los canales directos todavía no están publicados. El formulario funciona.',
    nuevaPestana: '(abre en una pestaña nueva)',
  },

  pie: {
    navegacion: 'Secciones',
    contacto: 'Contacto',
    derechos: 'Todos los derechos reservados',
    nuevaPestana: '(abre en una pestaña nueva)',
    sinCanales: 'Pendiente de publicar',
    sistema: 'Sistema de identidad · edición 2.2',
    privacidad: 'Aviso de privacidad',
  },

  privacidad: {
    etiqueta: 'PRIVACIDAD',
    soloEspanol: 'Este aviso se publica en español, el idioma que exige la ley mexicana de protección de datos.',
  },

  ofertas: {
    etiqueta: 'PARA EMPEZAR',
    titulo: 'Dos formas de ',
    acento: 'probarnos',
    tituloDespues: ' antes de un proyecto.',
    desde: 'Desde {{precio}}',
    gratis: 'Sin costo',
    revisionPcb: {
      titulo: 'Revisión de tu PCB',
      texto: 'Nos mandas tu proyecto de KiCad antes de fabricar y te devolvemos un reporte con cada hallazgo: reglas de JLCPCB, huellas contra la hoja de datos, desacoplo, ruteo y la BOM (si cada pieza existe en LCSC y si es Basic o Extended). Cuando apliques los cambios, revisamos una vez más. No incluye rediseño. El precio queda cerrado antes de empezar.',
      boton: 'Pide tu revisión',
      mensaje: 'Hola, quiero una revisión de mi PCB antes de fabricarla. Mi proyecto es:',
    },
    diagnostico: {
      titulo: 'Diagnóstico de 30 min',
      texto: 'Una videollamada para que nos cuentes tu idea o qué se rompe hoy en tu operación. Te decimos qué haríamos primero y cuánto costaría, sin compromiso.',
      botonAgenda: 'Agenda 30 min',
      botonWhatsapp: 'Pide tu diagnóstico',
      mensaje: 'Hola, quiero agendar el diagnóstico de 30 min. Lo que quiero construir o resolver es:',
    },
  },

  // ── Laboratorio · §1.3 y §1.9 del manual 2.2 ────────────────────────────
  laboratorio: {
    etiqueta: 'LABORATORIO',
    titulo: 'Lo que construimos por ',
    acento: 'iniciativa propia',
    tituloDespues: ' y publicamos abierto.',
    entradilla:
      'Nada entra al Laboratorio sin algo que se pueda revisar: un repositorio, un render, una demo o una cifra. Cada pieza dice en qué estado está, y lo que madura sale como producto con nombre, «por Ayemi».',
    guiaEmi:
      'Cada placa tiene su diseño en GitHub y dice en qué paso va. Empieza por la que se parezca a lo que quieres aprender.',

    placas: {
      etiqueta: 'PLACAS EDUCATIVAS · DISEÑO LIBRE',
      titulo: 'Chispa, Enlace e Impulso',
      entradilla:
        'Tres placas para aprender sin cables, una por familia de microcontrolador. El diseño es libre: el proyecto de KiCad, los Gerber, la BOM y el firmware están en GitHub. El nombre y el logotipo siguen siendo de Ayemi.',
    },

    wabot: {
      etiqueta: 'SERVICIO PROPIO',
      titulo: 'WaBot, avisos por ',
      acento: 'WhatsApp',
      tituloDespues: '.',
      entradilla:
        'Los recordatorios se mandaban uno por uno desde el teléfono. Ahora cualquier sistema los programa con una petición HTTP, y el panel muestra qué salió y a quién.',
      estadoRotulo: 'ESTADO',
      estadoActual: 'En operación para uso propio, con una sesión de WhatsApp Web',
      estadoSiguiente: 'Versión para clientes sobre la API oficial de WhatsApp Business',
      medidasRotulo: 'MEDIDAS',
      medidas: [
        { que: 'Servidores', valor: '2 VMs · 1 GB de RAM c/u' },
        { que: 'RAM del emisor', valor: 'unos 170 MB, sin navegador' },
        { que: 'Cómputo', valor: 'Capa gratuita de Oracle Cloud' },
        { que: 'Cadencia', valor: '1 mensaje cada 1.5–4 s' },
        { que: 'Puertos abiertos a internet', valor: '0 (Cloudflare Tunnel)' },
      ],
      pilaRotulo: 'PILA TÉCNICA',
      documentacion: 'Leer la documentación de la API',
      arquitecturaRotulo: 'CÓMO ESTÁ HECHO',
      arquitectura: [
        {
          capa: 'Panel',
          que: 'React en Vercel. Se vincula el número con un QR, se envía o se programa, y cada envío muestra su resultado por número.',
        },
        {
          capa: 'Núcleo',
          que: 'La API, los envíos programados y el registro en SQLite, en una VM de Oracle Cloud. Sale a internet por Cloudflare Tunnel, sin abrir puertos.',
        },
        {
          capa: 'Puente',
          que: 'Las dos VMs viven en redes distintas. El núcleo llega al emisor por un túnel SSH cuya llave solo puede abrir un puerto.',
        },
        {
          capa: 'Emisor',
          que: 'Una sesión de WhatsApp con Baileys, sin navegador: 170 MB de RAM en lugar de los 500 de un Chromium. Envía en fila, con pausas, y se reinicia solo.',
        },
      ],
      esperaTitulo: 'Avisos por WhatsApp para tu negocio',
      esperaTexto:
        'Para el negocio que hoy manda a mano sus recordatorios de citas, cobros o pedidos listos. Únete a la lista de espera y te avisamos primero, con el precio, antes de abrirla.',
      incluyeRotulo: 'QUÉ INCLUYE',
      incluye: [
        'El número de tu negocio vinculado y vigilado',
        'Panel para enviar, programar y ver qué salió',
        'Conexión con tu agenda o tu sistema de ventas',
        'Documentación de la API y sesión de traspaso',
      ],
      nota: 'La versión para clientes usará la API oficial de WhatsApp Business, no la sesión de WhatsApp Web de la versión de uso propio. Así tu número no corre riesgo de bloqueo.',
      boton: 'Únete a la lista de espera',
      mensaje:
        'Hola, quiero unirme a la lista de espera de WaBot, los avisos por WhatsApp. Mi negocio es:',
    },

    cierre: {
      titulo: '¿Necesitas algo más específico? ',
      acento: 'Lo construimos.',
    },

    anticipo: {
      wabot: 'Avisos por WhatsApp',
      boton: 'Ver el Laboratorio',
    },
  },

  // ── Casos · /casos ──────────────────────────────────────────────────────
  casos: {
    etiqueta: 'CASOS',
    titulo: 'Lo que ya ',
    acento: 'entregamos',
    tituloDespues: '.',
    entradilla:
      'Solo trabajo real. Cuando se hizo para otra marca, esa marca se nombra y se dice que es independiente de Ayemi; lo que no se publica sin permiso son sus datos, su código y sus cifras.',
    estudioEtiqueta: 'CASO DE ESTUDIO · {{cliente}}',
    credito:
      'Sitio de {{cliente}}, marca independiente de Ayemi. Ayemi lo construyó como proveedor de desarrollo.',
    leerCaso: 'Leer el caso',
    otrosTitulo: 'Otros trabajos entregados',
    otrosEntradilla:
      'Piezas más pequeñas, cada una con su ficha: qué resuelve, con qué está hecha y dónde verla.',
    verFicha: 'Ver la ficha',
    cierre: '¿Tienes algo parecido? Cuéntanos tu idea o qué se rompe hoy.',
  },

  // ── Galería /proyectos (refactorización 2026-11, T5) ───────────────────
  proyectos: {
    etiqueta: 'PROYECTOS',
    titulo: 'Proyectos que puedes ',
    acento: 'ver funcionando',
    tituloDespues: '.',
    entradilla:
      'Trabajo real, con capturas y video de lo que hace. Cada proyecto dice si se hizo para un cliente o si es un proyecto demostrativo de Ayemi.',
    filtros: 'Filtrar proyectos',
    filtroTipo: 'TIPO',
    filtroStack: 'STACK',
    categorias: {
      tiendas: 'Tiendas',
      pagos: 'Pagos',
      ia: 'IA',
      integraciones: 'Integraciones',
      hardware: 'Hardware',
    },
    contador_one: '{{count}} proyecto',
    contador_other: '{{count}} proyectos',
    grupos: {
      casos: 'Casos de clientes',
      laboratorio: 'Proyectos del Laboratorio',
    },
    demostrativo: 'PROYECTO DEMOSTRATIVO',
    vacioTitulo: 'Ningún proyecto coincide con estos filtros.',
    vacioTexto: 'Quita alguno para ver más proyectos.',
    quitarFiltros: 'Quitar filtros',
    // ── Galería 4.0 (guía del portafolio, 23/12/2026) ─────────────────────
    cifras: {
      publicados: 'proyectos publicados',
      laboratorio: 'demos del laboratorio',
      enCurso: 'más en el taller',
    },
    masPiezas: '+{{count}}',
    filtroStackAbrir: 'Filtrar por tecnología',
    conVideo: 'Video de {{s}} s',
    demoEnVivo: 'Demo en vivo',
    demoGuiada: 'Demo guiada',
    verProyecto: 'Ver el proyecto',
    taller: {
      etiqueta: 'EN EL TALLER',
      titulo: 'Lo que estamos ',
      acento: 'construyendo',
      tituloDespues: '.',
      entradilla:
        'Proyectos con el código avanzado que todavía no tienen su ficha. Cuando la tengan, aparecerán arriba con video, capturas y demo.',
      estados: {
        staging: 'Demo en pruebas',
        construccion: 'En construcción',
      },
    },
  },

  caso: {
    etiqueta: 'CASO · {{cliente}}',
    problema: 'El problema',
    hicimos: 'Qué hicimos',
    resultado: 'Resultado',
    capturas: 'Capturas',
    testimonio: 'Testimonio',
    pila: 'PILA TÉCNICA',
    mensajeWhatsapp: 'Hola, vi el caso de {{cliente}} y tengo algo parecido en mi operación.',
    // ── Página de caso (refactorización 2026-11, T6) ─────────────────────
    demostrativo: 'Proyecto demostrativo de Ayemi',
    sinRelacion: 'Ayemi no tiene relación con {{marca}}.',
    pruebalo: 'Pruébalo',
    abrirDemo: 'Abrir la demo',
    usuarioPrueba: 'Usuario de prueba',
    claveDePrueba: 'Clave de prueba',
    copiar: 'Copiar',
    copiado: 'Copiado',
    seReinicia: 'Reinicio de la demo: {{cada}}.',
    comoEstaHecho: 'Cómo está hecho',
    verCodigo: 'Ver el código',
    entregariamos: 'Lo que entregaríamos',
    entrega: [
      {
        titulo: 'Código a tu nombre',
        texto: 'el repositorio y la infraestructura quedan en tus cuentas desde el primer día.',
      },
      {
        titulo: 'Documentación',
        texto: 'cómo se instala, cómo se opera y cómo lo retoma otro equipo.',
      },
      {
        titulo: 'Traspaso',
        texto: 'una sesión de entrega técnica y un documento de operación.',
      },
    ],
    cierreTitulo: '¿Lo quieres para tu negocio?',
    cierreBoton: 'Escríbenos por WhatsApp',
    mensajeProyecto: 'Hola, vi «{{titulo}}» en {{dominio}} y quiero algo así para mi negocio.',
    // ── Página de proyecto 4.0 ───────────────────────────────────────────
    volver: 'Todos los proyectos',
    verVideo: 'Ver el video',
    clienteEtiqueta: 'Caso de cliente',
    enEscritorio: 'En escritorio',
    enTelefono: 'En el teléfono',
    anterior: 'Anterior',
    siguiente: 'Siguiente',
    demoGuiadaTitulo: 'Te la mostramos en vivo',
    demoGuiadaTexto:
      'Esta demo no está abierta al público. Escríbenos y te la enseñamos en una llamada, con datos de prueba.',
    demoGuiadaBoton: 'Pedir la demo guiada',
    mensajeDemoGuiada: 'Hola, vi «{{titulo}}» en {{dominio}} y quiero ver la demo guiada.',
    codigoTitulo: 'El código',
    codigoSolicitud: 'El repositorio no es público. Si quieres revisarlo, pídelo y lo recorremos contigo.',
    codigoBoton: 'Pedir acceso al código',
    mensajeCodigo: 'Hola, vi «{{titulo}}» en {{dominio}} y me gustaría revisar el código.',
    cierreEntradilla: 'Lo adaptamos a tu operación y te lo entregamos documentado, probado y a tu nombre.',
  },

  // ── Portada: destacados, transparencia y preguntas (refactorización 2026-11, T9)
  confianza: {
    destacados: {
      titulo: 'Proyectos destacados',
      verTodos: 'Ver todos los proyectos',
    },
    transparencia: {
      comprobada: 'Comprobada el',
    },
    preguntas: {
      etiqueta: 'PREGUNTAS FRECUENTES',
      titulo: 'Lo que nos preguntan antes de empezar.',
      lista: [
        {
          p: '¿Cuánto tarda?',
          r: 'Te damos una fecha con rango al cotizar: un mínimo, un máximo y los supuestos que sostienen cada uno. Entregamos por pasos cortos, así que ves avances funcionando antes del final.',
        },
        {
          p: '¿El código es mío?',
          r: 'Sí. El repositorio, la infraestructura y la documentación quedan a tu nombre desde el primer día. Si mañana otro equipo lo retoma, tiene todo lo que necesita.',
        },
        {
          /* Pendiente de Dirección antes de producción (bitácora, T9). */
          p: '¿Qué pasa después de la entrega?',
          r: 'Cerramos con una sesión de entrega técnica y un documento de operación. Si quieres que sigamos a cargo después, lo acordamos por escrito con su propio alcance.',
        },
        {
          p: '¿Trabajan con hardware?',
          r: 'Sí. Diseñamos placas electrónicas y te entregamos el proyecto de KiCad editable y los archivos de fabricación (Gerber, BOM, CPL). En Hardware (/pcb) está el detalle.',
        },
        {
          p: '¿Cómo se cotiza?',
          r: 'Primero entendemos qué quieres construir. Después te mandamos una estimación con rango y los supuestos que la sostienen; si el alcance cambia, el cambio se escribe antes de hacerlo.',
        },
        {
          p: '¿Las demos son de clientes?',
          r: 'No. Los proyectos del Laboratorio son proyectos demostrativos de Ayemi, hechos para que pruebes cómo trabajamos. Los casos de clientes van aparte y rotulados como tales.',
        },
        {
          /* Pendiente de Dirección antes de producción (bitácora, T9). */
          p: '¿Firmamos confidencialidad?',
          r: 'Sí. Si tu proyecto lo necesita, firmamos un acuerdo de confidencialidad antes de que nos cuentes los detalles.',
        },
        {
          p: '¿Cómo empiezo?',
          r: 'Escríbenos por WhatsApp o desde el formulario con lo que quieres construir. Basta una descripción breve para la primera conversación.',
        },
      ],
    },
  },

  enlaces: {
    // Claim de marca (§1.11): dos frases, la segunda en cian.
    claim: 'Lo construimos.',
    claimAcento: 'Es tuyo.',
    entradilla: 'Software, placas electrónicas e integraciones a la medida, documentados y a tu nombre.',
    // Voz de Emi (§4.6): segunda persona, dos frases, sin emojis.
    emi: 'Hola, soy Emi. Cuéntanos qué quieres construir y te respondemos por WhatsApp.',
    redes: 'Redes de Ayemi',
    mensajeWhatsapp: 'Hola, los vi en redes y quiero platicar de un proyecto.',
    mensaje: {
      titulo: 'Escríbenos por WhatsApp',
      ayuda: 'Elige el tema, cuéntanos tu idea y el mensaje se abre listo en WhatsApp.',
      temaEtiqueta: 'Tema',
      temas: ['Software a la medida', 'Placa electrónica (PCB)', 'Integración o automatización', 'Otra idea'],
      ideaEtiqueta: 'Tu idea',
      ideaPista: 'Qué quieres construir, qué problema resuelve y para cuándo.',
      nombreEtiqueta: 'Tu nombre (opcional)',
      nombrePista: 'Cómo te llamas',
      saludo: 'Hola, Ayemi.',
      soy: 'Soy {{nombre}}.',
      quiero: 'Quiero platicar de: {{tema}}.',
      enviar: 'Enviar por WhatsApp',
      nota: 'Te respondemos en horario laboral.',
    },
    accesos: {
      laboratorio: { titulo: 'Laboratorio', texto: 'Placas abiertas y lo que construimos por iniciativa propia.' },
      pcb: { titulo: 'Diseño de placas (PCB)', texto: 'Del esquema a los archivos de fabricación.' },
      agenda: { titulo: 'Diagnóstico de 30 min', texto: 'Una videollamada para revisar tu idea.' },
      youtube: { titulo: 'Nuestros videos', texto: 'Guías y lo que construimos, en YouTube.' },
      caso: { titulo: 'Caso: sitio de ITA', texto: 'Un sitio bilingüe para una empresa de servicios.' },
      sitio: { titulo: 'Conoce Ayemi', texto: 'Qué construimos y cómo trabajamos.' },
    },
    pie: 'Ayemi · Fábrica de software e innovación',
  },

  // ── Video de un proyecto (VideoProyecto) ───────────────────────────────
  video: {
    pausar: 'Pausar el video',
    reproducir: 'Reproducir el video',
  },

  // ── Quién está detrás (oculta: SITIO.mostrarQuienEstaDetras) ───────────
  quienEstaDetras: {
    titulo: 'Quién está detrás',
  },

  cookies: {
    region: 'Aviso de cookies',
    texto: 'Usamos cookies de Google Analytics, Meta y Microsoft Clarity para medir qué funciona en el sitio. Tus datos y cómo desactivarlas, en el',
    enlace: 'aviso de privacidad',
    aceptar: 'Entendido',
  },
};

const en = {
  controles: {
    inicio: 'Ayemi · back to top',
    navegacion: 'Sections',
    preferencias: 'Site preferences',
    saltarContenido: 'Skip to content',
    tema: 'Change theme',
    temaClaro: 'Switch to light theme',
    temaOscuro: 'Switch to dark theme',
    idioma: 'Change language',
    abrirMenu: 'Open the section menu',
    anterior: 'Previous category',
    siguiente: 'Next category',
    cerrar: 'Close',
  },

  nav: {
    queConstruimos: 'What we build',
    comoTrabajamos: 'How we work',
    laboratorio: 'Lab',
    proyectos: 'Projects',
    contacto: 'Contact',
  },

  hero: {
    etiqueta: 'SOFTWARE AND INNOVATION FACTORY',
    tituloAntes: 'You have an idea. We turn it into ',
    tituloAcento: 'something that works',
    tituloDespues: '.',
    descripcion:
      'Custom software, electronic boards and integrations. We build it with method and hand it over documented, tested and in your name.',
    botonPrimario: 'See projects',
    botonSecundario: 'Tell us your idea',

    pausarCapturas: 'Pause the screenshots',
    reanudarCapturas: 'Resume the screenshots',

    emiSaludo:
      'Hi, I am Emi. I walk with you while you explore what we build and how we do it.',
    emiPie: 'I guide you section by section',

    panelEtiqueta: 'WHAT YOU GET',
    pruebas: {
      llavesTitulo: 'Handed over with the keys',
      llavesTexto:
        'The repository, the manufacturing files (KiCad, Gerber, BOM, CPL), the infrastructure and the documentation are in your name from day one.',
      rangoTitulo: 'Estimates with a range',
      rangoTexto:
        'A minimum, a maximum and the assumptions behind both. Never a single loose figure.',
      traspasoTitulo: 'Handover included',
      traspasoTexto:
        'Every project closes with a technical handover session and an operations document.',
    },
    datoEstado: 'handover',
    datoValor: 'documented · tested · operable',
  },

  servicios: {
    etiqueta: 'WHAT WE BUILD',
    titulo: 'Software, hardware or ',
    acento: 'both',
    tituloDespues: ', in four lines.',
    entradilla:
      'Everything is signed Ayemi. The lines describe the kind of work; they are not separate brands.',
    guiaEmi:
      'If you are not sure which one fits, start with the closest. We refine it when we talk.',

    lineas: {
      plataformas: {
        nombre: 'Platforms',
        descripcion:
          'The system your idea or your operation needs and no off-the-shelf product covers. Designed around what you want to build or how your team works today, not around how it should work.',
        entregables: [
          'Repository in your name',
          'Operations documentation',
          'Automated tests',
          'Technical handover session',
        ],
      },
      automatizacion: {
        nombre: 'Automation',
        descripcion:
          'Repetitive work stops taking up people. Processes that live in copy and paste today start running on their own and speak up when something drifts.',
        entregables: [
          'Scheduled jobs',
          'Alerts when something fails',
          'A log of every run',
          'Documented rollback',
        ],
      },
      integraciones: {
        nombre: 'Integrations',
        descripcion:
          'The systems you already use stop standing alone. Invoicing, inventory, bank and store talking to each other without anyone typing twice.',
        entregables: [
          'Documented APIs',
          'Scheduled synchronisation',
          'Error handling and retries',
          'Traceability for every record',
        ],
      },
      hardware: {
        nombre: 'Hardware',
        descripcion:
          'The board your sensor, machine or prototype needs, designed in KiCad and ready to manufacture at JLCPCB. With the full project in your name.',
        entregables: [
          'Schematic and PCB in KiCad',
          'Gerber, BOM and CPL',
          '3D model in STEP',
          'Manufacturing order',
        ],
        enlace: 'See PCB design',
      },
    },

    nota: 'The four lines share method, team and signature. If your project crosses more than one, it is not quoted separately: it is solved as a single system.',
  },

  // ── PCB design · servicio-pcb ────────────────────────────────────────────
  pcb: {
    whatsapp:
      'Hi, I would like a quote for a PCB design. This is what the board needs to do:',

    portada: {
      etiqueta: 'PCB DESIGN',
      titulo: 'From idea to ',
      acento: 'manufactured',
      tituloDespues: ' board.',
      entradilla:
        'We design your circuit in KiCad and hand you everything the factory asks for: Gerber, BOM and pick-and-place. You decide whether we place the order or you do it with your own account.',
      primario: 'Get a quote',
      secundario: 'See the process',
    },

    entregables: {
      etiqueta: 'WHAT YOU GET',
      titulo: 'Files that are ',
      acento: 'yours',
      tituloDespues: ', ready to manufacture.',
      entradilla:
        'They open in KiCad, no licenses involved. If you want to change something tomorrow, you do not depend on us.',
      lista: [
        'Schematic in PDF and KiCad',
        'Editable PCB in KiCad',
        'Gerber and drill files',
        'BOM with quantities and footprints',
        'CPL with the position of every part',
        '3D model in STEP for your enclosure',
        'ERC and DRC report',
      ],
    },

    proceso: {
      etiqueta: 'THE PROCESS',
      titulo: 'Six steps, and each one leaves something in ',
      acento: 'your hands',
      tituloDespues: '.',
      entradilla:
        'Every step ends with a file you can review. If something does not add up, it is fixed right there, not after the board is back from the factory.',
      guiaEmi:
        'When each step closes, we send you what was done. That way nothing catches you off guard.',
      pasos: {
        requisitos: {
          titulo: 'Requirements',
          texto:
            'We start from what the board must do, not from a schematic. If something does not add up, we say so before drawing a single line.',
          rotulo: 'WHAT WE ASK YOU',
          puntos: [
            'What it measures, controls or talks to',
            'How it is powered',
            'Where it will live: enclosure, temperature, noise',
            'Connectors and maximum size',
            'How many units and on what budget',
          ],
        },
        esquematico: {
          titulo: 'Schematic',
          texto:
            'The circuit is split into sheets: power, microcontroller, communications and sensors. Every part is chosen with real stock at the supplier.',
          rotulo: 'WHEN THE STEP CLOSES YOU GET',
          puntos: [
            'Schematic in PDF to review',
            'Preliminary parts list, with stock',
            'Open questions, in writing',
          ],
        },
        ruteo: {
          titulo: 'Layout',
          texto:
            'Parts are placed and traces are routed, with ground planes and the factory rules loaded from the very start.',
          rotulo: 'WHEN THE STEP CLOSES YOU GET',
          puntos: [
            '3D view of the board to check dimensions',
            'Position of connectors and mounting holes',
            'STEP model to try in your enclosure',
          ],
        },
        verificacion: {
          titulo: 'Verification',
          texto:
            'Before manufacturing, KiCad checks the circuit (ERC) and the board (DRC) against the factory rules. Nothing ships with errors.',
          rotulo: 'WHEN THE STEP CLOSES YOU GET',
          puntos: [
            'ERC report with zero errors',
            'DRC report against the factory rules',
            'What was checked by hand, as a list',
          ],
        },
        archivos: {
          titulo: 'Manufacturing files',
          texto:
            'What the factory needs to build and assemble: one Gerber per layer, drill files, the bill of materials and the position of every part.',
          rotulo: 'WHEN THE STEP CLOSES YOU GET',
          puntos: [
            'One Gerber per layer and drill files',
            'BOM with quantities and footprints',
            'CPL with the position of every part',
            'Complete, editable KiCad project',
          ],
        },
        fabricacion: {
          titulo: 'Manufacturing',
          texto:
            'We upload the files to JLCPCB, review the preview of every layer and confirm the assembly. If you prefer to order it yourself, we walk you through it.',
          rotulo: 'WHEN THE STEP CLOSES YOU GET',
          puntos: [
            'Preview of every layer before paying',
            'Manufacturing and assembly quote',
            'Order tracking until delivery',
          ],
        },
      },
    },

    placas: {
      etiqueta: 'OUR OWN BOARDS',
      titulo: 'Three boards, three ',
      acento: 'microcontrollers',
      tituloDespues: '.',
      entradilla:
        'One board per microcontroller family. Each card says where it stands, and until a design is published we show no figures.',
      preparado: 'Slot ready. No design published yet.',
      vistas: {
        control: 'Board view',
        perspectiva: 'Perspective',
        superior: 'Top',
        inferior: 'Bottom',
      },
      ficha: {
        medidas: 'Size',
        capas: 'Layers',
        componentes: 'Parts',
        vias: 'Vias',
      },
      alt: '3D render of {{nombre}}, {{vista}} view.',
      repositorio: 'View the design on GitHub',
      respaldo: 'BY AYEMI',
      estados: {
        rotulo: 'STATUS',
        disenoCompleto: 'Design complete · ERC and DRC clean',
        disenoVerificado: 'Design verified · ready to manufacture',
        fabricadoProbado: 'Manufactured and tested',
        alcanzado: '(reached)',
        pendiente: '(pending)',
      },
      lista: {
        atmega328p: {
          nombre: 'Chispa by Ayemi',
          producto: 'Chispa',
          descripcion:
            'ATmega328P for learning to code from age 10 to 15: lights, buttons, sound and sensors already on board, no wires.',
        },
        esp32: {
          nombre: 'Enlace by Ayemi',
          producto: 'Enlace',
          descripcion:
            'ESP32 with WiFi for middle and high school: reads temperature and humidity and is controlled from a phone.',
        },
        stm32: {
          nombre: 'Impulso by Ayemi',
          producto: 'Impulso',
          descripcion:
            '32-bit STM32 for university: native USB, SWD debugging, motion sensor and microSD.',
        },
      },
    },

    preguntas: {
      etiqueta: 'FAQ',
      titulo: 'Before you ',
      acento: 'ask for a quote',
      tituloDespues: '.',
      lista: [
        {
          p: 'Do I need to bring a schematic?',
          r: 'No. Tell us what the board must do, where it will live and how it is powered. We draw the schematic.',
        },
        {
          p: 'Who manufactures the board?',
          r: 'We work with JLCPCB. We can place the order for you or hand you the files ready to order with your own account.',
        },
        {
          p: 'Are the files mine?',
          r: 'Yes. You get the full KiCad project, editable and license-free, plus the manufacturing files.',
        },
        {
          p: 'How long does it take?',
          r: 'It depends on how complex the board is. We give you a concrete date with the quote; JLCPCB adds its own production and shipping time.',
        },
      ],
    },

    cierre: {
      etiqueta: 'GET A QUOTE',
      titulo: 'Tell us what your board must ',
      acento: 'do',
      tituloDespues: '.',
      guiaEmi: 'A photo of your prototype or a hand sketch is enough to start.',
      whatsapp: 'Message us on WhatsApp',
      correo: 'Or by email:',
    },
  },

  metodo: {
    etiqueta: 'HOW WE WORK',
    titulo: 'Order comes before ',
    acento: 'talent',
    tituloDespues: '.',
    entradilla:
      'There is a way of doing things and it is written down. That is what lets someone else pick the work up without doing archaeology.',
    guiaEmi:
      'Four steps, and each one leaves something in your hands. Below is the comparison with the other options.',

    pasos: {
      entender: {
        titulo: 'Understand what you want to build',
        texto:
          'Before proposing anything we look at what is there: your idea, the prototype that already exists or how you work today. What it must do, where it breaks and which file cannot go missing.',
        entrega: 'Requirements in writing',
      },
      disenar: {
        titulo: 'Design the system',
        texto:
          'Scope is agreed with a minimum, a maximum and the assumptions behind both. What is left out is written down too.',
        entrega: 'Scope with range and assumptions',
      },
      construir: {
        titulo: 'Build with method',
        texto:
          'Versioned code and designs, with tests and short deliveries: one deployment or one manufacturing file per step. You see working progress, not screenshots.',
        entrega: 'Reviewable partial deliveries',
      },
      entregar: {
        titulo: 'Hand over with the keys',
        texto:
          'The repository, the manufacturing files, the infrastructure and the documentation end up in your name. It closes with a technical session, not an email.',
        entrega: 'Handover and operations document',
      },
    },
  },

  trabajos: {
    estados: {
      entregada: 'Delivered',
      'en-curso': 'On the line',
    },

    lineas: {
      pcb: {
        nombre: 'Schematics & PCB',
        descripcion:
          'From the schematic to the fabrication files. Boards routed so they can be produced, measured and repaired, not just so the prototype works.',
      },
      circuitos: {
        nombre: 'Electrical circuits',
        descripcion:
          'Power and control diagrams, panels and protections. What makes a machine start without anyone having to guess the wiring.',
      },
      firmware: {
        nombre: 'Firmware',
        descripcion:
          'Microcontroller programs: sensor reading, industrial buses and real-time control. With the code versioned, not sitting on somebody’s laptop.',
      },
      cad: {
        nombre: '3D & CAD',
        descripcion:
          'Computer-aided design, mechanical parts and enclosures ready to print or machine. With measurements, tolerances and a drawing.',
      },
      interfaces: {
        nombre: 'Interfaces',
        descripcion:
          'Applications and components people use to run a system every day. Built for whoever spends eight hours in them, not for the screenshot.',
      },
      landings: {
        nombre: 'Landing pages',
        descripcion:
          'Presentation sites that load fast, get found and explain an offer without wasting anybody’s time.',
      },
      paneles: {
        nombre: 'Dashboards',
        descripcion:
          'Where the real state of the operation shows: inventory, sensors, progress, alerts. One fact per screen, not a wall of decoration.',
      },
      tiendas: {
        nombre: 'Online stores',
        descripcion:
          'Commerce wired into the inventory and invoicing that already exist, so selling does not mean entering everything twice.',
      },
    },

    enlaces: {
      demo: 'See it live',
      repositorio: 'Repository',
      caso: 'Case study',
      esquematico: 'Schematic',
      render: 'Render',
      gerbers: 'Fabrication files',
      ficha: 'Data sheet',
      video: 'Video',
    },

    ficha: {
      volver: 'Back to Cases',
      medidas: 'MEASUREMENTS',
      pila: 'TECHNICAL STACK',
      arquitectura: 'HOW IT IS BUILT',
      servicio: 'SERVICE',
      incluye: 'What it includes',
      linea: 'Line',
      anio: 'Year',
      estado: 'Status',
      sector: 'Sector',
      cliente: 'Client',
      aporte: 'Ayemi’s contribution',
      anterior: 'Previous',
      siguiente: 'Next',
      masDeLaLinea: 'More parts from this line',
      sinEnlacesTitulo: 'No public links yet',
      sinEnlacesTexto:
        'This part belongs to a client and there is no authorisation yet to publish the repository or a demo. If the technical detail is useful to you, ask and we will go through it.',

      /* Third-party brands. Three statements, none of them spare: the brand is
         independent, what Ayemi did, and that naming it implies no endorsement. */
      atribucionTitulo: '{{cliente}} is an independent brand',
      atribucionTexto:
        '{{cliente}} is not part of Ayemi, nor Ayemi part of {{cliente}}. This part is work Ayemi did for them as a development supplier; the product, the brand and the data are theirs. It appears here as a work reference, not as an endorsement, partnership or recommendation on their side. Trademarks and trade names belong to their respective owners.',

      cierre:
        'Have something similar? Tell us your idea or what breaks today.',
      cierreBoton: 'Let’s talk about your case',
    },
  },

  noEncontrada: {
    titulo: 'This page is not here.',
    texto:
      'The address does not match anything published. The link may have changed.',
    emi: 'Nothing you did wrong. Here is where to go next.',
    inicio: 'Go to the start',
    laboratorio: 'See the Lab',
    secciones: 'WHERE TO GO NEXT',
  },

  emi: {
    etiqueta: 'WHO WALKS WITH YOU',
    titulo: 'Emi',
    quienEs:
      'Emi is an assistant: the part of Ayemi that talks to you when you need help. He accompanies, warns, celebrates and explains; he never quotes and never signs.',
    nucleo:
      'His antenna is topped by El Núcleo, the same cyan circle that crowns the “i” in the logotype. That detail is what makes him belong to the system rather than being a loose drawing.',

    lasExpresiones: 'THE EIGHT EXPRESSIONS',
    lasPoses: 'THE FOUR POSES',
    cuando: 'WHEN IT IS USED',
    diria: 'WHAT HE WOULD SAY',
    retratoAlt: 'Emi with a {{expresion}} expression',

    expresiones: {
      feliz: {
        nombre: 'Happy',
        cuando: 'The default. Welcome, general success, new account.',
        dice: 'Hello. Shall we start with your first process?',
      },
      atento: {
        nombre: 'Listening',
        cuando: 'Paying attention. Forms, chat, questions.',
        dice: 'I am reading. Tell me what you need.',
      },
      procesando: {
        nombre: 'Working',
        cuando: 'Loading, deployment in progress, calculation.',
        dice: 'Getting your dashboard ready.',
      },
      celebrando: {
        nombre: 'Celebrating',
        cuando: 'Successful deployment, milestone, confirmed payment.',
        dice: 'Done. Your process is saved.',
      },
      alerta: {
        nombre: 'Warning',
        cuando: 'Recoverable warning. Quota, confirmation required.',
        dice: 'You have two sends left this month. You can extend whenever you want.',
      },
      error: {
        nombre: 'Error',
        cuando: 'Blocking failure. Lost connection, broken build.',
        dice: 'Something failed on our side. We are already looking at it.',
      },
      vacio: {
        nombre: 'Empty',
        cuando: 'No results, clean inbox, page not found.',
        dice: 'There is nothing here yet.',
      },
      reposo: {
        nombre: 'Idle',
        cuando: 'Inactivity, session paused.',
        dice: 'I am still here when you want to pick it up.',
      },
    },

    poses: {
      flotando: 'Floating',
      saludando: 'Waving',
      senalando: 'Pointing',
      celebrando: 'Celebrating',
    },

    dondeSi: 'Where he belongs',
    dondeNo: 'Where he does not',
    donde: {
      si: [
        'Empty states, loading, success and error',
        'Chat and help centre',
        'Onboarding and tutorials',
        'Product documentation',
        'Social and community',
        'Status and error pages',
        'Ads and pieces without a price',
      ],
      no: [
        'Contracts and legal annexes',
        'Invoices and quotes',
        'Technical and commercial proposals',
        'Corporate stationery',
        'Email signature',
        'Serious incident communication',
        'Ads and pieces with a price',
      ],
    },

    nota: 'On this site Emi does the two things that are his: he welcomes you and walks you through each section, and he stays with you in the states where something is missing, loading or going right. What he never does is sign: the signature is the logotype, not him.',
  },

  stack: {
    etiqueta: 'TECHNICAL CAPABILITY',
    tituloAntes: 'Technologies we ',
    tituloAcento: 'work with',
    subtitulo:
      'From firmware and industrial protocols through to cloud deployment. Every piece is chosen because someone has to maintain it afterwards.',
    guiaEmi:
      'Switch category with the arrows. Hover over the system and it stops so you can read it.',
    contador: '{{count}} technologies',
    contadorPosicion: '{{actual}} of {{total}}',
    pista: 'Tap a node for details',
    categorias: {
      frontend: 'Interface',
      backend: 'Services & APIs',
      datos: 'Databases',
      nube: 'Cloud & deployment',
      embebido: 'Embedded & IoT',
      electronica: 'Electronics',
      cad: '3D & CAD',
    },
  },

  posicionamiento: {
    etiqueta: 'HOW WE WORK',
    titulo: 'Against the ',
    acento: 'alternatives',
    tituloDespues: '.',

    guiaEmi:
      'Here is the comparison without decoration. If you recognise yourself in one of the four profiles below, you fit.',

    declaracion:
      'For anyone with an idea or a problem who wants to take the next step, Ayemi is the software and innovation factory that builds it in software, hardware or both and hands it over as yours, because it works with engineering method and explains every decision.',

    frenteTitulo: 'Why Ayemi and not another option',
    frente: {
      freelance: {
        quien: 'Against a freelancer',
        ventaja:
          'Ayemi has method and continuity. The project does not depend on one person’s calendar or memory.',
      },
      agencia: {
        quien: 'Against a large agency',
        ventaja:
          'Direct contact with no overhead markup. You talk to whoever builds it, not to whoever forwards it.',
      },
      estanteria: {
        quien: 'Against an off-the-shelf product',
        ventaja:
          'Whether it is software or a development board, Ayemi fits the real case and leaves you the files to carry on without us.',
      },
    },

    publicoTitulo: 'Who this is for',
    publicoEntradilla:
      'They range from people who do not code to people who read schematics. The what and the why are said in your language; the how stays verifiable (files, figures, repository) for anyone who wants to check it.',
    queLeDuele: 'WHAT HURTS',
    queEspera: 'WHAT THEY EXPECT',

    publico: {
      emprendedores: {
        quien: 'Entrepreneurs',
        es: 'They have an idea and need the first working prototype without giving up ownership of what gets built.',
        duele:
          'An idea without a prototype cannot be shown or tested, and whoever builds it often keeps the files.',
        espera: 'A clear path from idea to prototype, with files of their own.',
      },
      pymes: {
        quien: 'Small and mid-sized businesses',
        es: 'Companies with their own operation that want to stop doing the repeatable by hand or launch something new.',
        duele:
          'Everything depends on one person and one file nobody else understands.',
        espera: 'Someone to turn that into a system and explain it to them.',
      },
      makers: {
        quien: 'Makers and students',
        es: 'They build and learn.',
        duele:
          'Closed boards, thin documentation and loose wires just to learn the basics.',
        espera: 'Open designs, documentation and boards to learn without wires.',
      },
      equipos: {
        quien: 'Teams inside companies',
        es: 'Operations, engineering or innovation areas that need a prototype, a tool or a board their IT area will not prioritise.',
        duele: 'They need something specific and have nobody inside to build it.',
        espera:
          'A responsive supplier that does not force them to fight for internal budget.',
      },
    },
  },

  quienes: {
    etiqueta: 'WHO WE ARE',
    titulo: 'A family business with ',
    acento: 'firm values',
    tituloDespues: '.',
    entradilla:
      'Ayemi is not a personal brand. It is made to grow, bring people in and keep going when people change.',
    guiaEmi:
      'Each value says how it is checked, so you do not have to take our word for it. Further down I tell you who I am.',
    manifiesto: 'Different parts running into a single work.',
    manifiestoNota: 'Ayemi speaks of confluence, current and flow.',
    propositoEtiqueta: 'PURPOSE',
    proposito:
      'Take an idea or a problem to the next step with software, hardware or both, and leave it built, documented and in the hands of whoever asked for it.',
    valoresTitulo: 'Four values, four checks',
    valoresEntradilla:
      'A value you cannot verify is not a value: it is decoration. Here are the four and how each one is checked.',
    comoSeComprueba: 'HOW IT IS CHECKED',

    valores: {
      metodo: {
        nombre: 'Method',
        significa:
          'Order comes before talent. There is a way of doing things and it is written down.',
        comprueba:
          'Versioned code and designs (repository, KiCad project), documented and verified: tests in software, ERC and DRC at 0 on boards. Anyone can pick them up.',
      },
      transparencia: {
        nombre: 'Transparency',
        significa:
          'Real timelines, costs and risks are stated, including when they are uncomfortable.',
        comprueba:
          'Estimates with a range and explicit assumptions. Scope changes are written down.',
      },
      flujo: {
        nombre: 'Flow',
        significa:
          'The value is in things moving without friction, not in looking complex.',
        comprueba:
          'Automation of the repeatable. Short, reviewable deliveries: one deployment or one manufacturing file per step.',
      },
      permanencia: {
        nombre: 'Permanence',
        significa:
          'Built to keep working when nobody is watching it any more.',
        comprueba:
          'No exotic dependencies. Handover documentation. Transfer is possible.',
      },
    },
  },

  contacto: {
    etiqueta: 'CONTACT',
    titulo: 'Tell us what you want to ',
    acento: 'build',
    tituloDespues: '.',
    entradilla:
      'You do not need to arrive with anything designed. Describing your idea, or how you work today and what breaks, is enough to start.',
    guiaEmi:
      'I am reading. Two lines about your idea or your problem is enough.',

    campos: {
      nombre: 'Name',
      correo: 'Email',
      empresa: 'Company',
      empresaAyuda: 'Optional. Helps us understand the context of the project.',
      mensaje: 'What you need',
      mensajeAyuda:
        'What you want to build or which problem you want to solve, and for whom.',
    },

    errores: {
      nombreFalta: 'Your name is missing, so we know how to address you.',
      correoFalta: 'The email is missing. It is how the reply gets back to you.',
      correoSinArroba:
        'That email has no at sign. Check that it is complete.',
      correoSinDominio:
        'The domain after the at sign is missing, for example .com or .mx.',
      mensajeFalta: 'The message is missing. Two lines about your idea is enough.',
      mensajeCorto:
        '{{faltan}} more characters gives us enough context to reply with something useful.',
    },

    enviar: 'Send message',
    enviando: 'Sending',

    enviandoTitulo: 'Sending your message',
    enviandoEmi: 'One moment, it is going out.',

    exitoTitulo: 'Message received',
    exitoTexto:
      'We reply within one business day. If it is urgent, the direct email is alongside.',

    borradorTitulo: 'A draft opened in your email',
    borradorTexto:
      'This site does not have a sending service connected yet, so we will not call something sent that never left: the message was prepared in your email client with the details already filled in. All that is left is to send it.',
    borradorAsunto: 'Project · {{nombre}}',

    falloTitulo: 'The message did not go out',
    falloTexto:
      'The sending service did not respond, and we would rather not call something delivered when it was not.',
    falloAccion: 'Open an email draft',

    revisaTitulo: 'A few details are missing',
    revisaTexto:
      'The marked fields show what is missing. Nothing you wrote was lost.',

    directoTitulo: 'Direct line',
    directoTexto: 'If you would rather skip the form.',
    canales: {
      correo: 'Email',
      mensaje: 'Direct message',
    },
    sinCanales:
      'The direct channels are not published yet. The form works.',
    nuevaPestana: '(opens in a new tab)',
  },

  pie: {
    navegacion: 'Sections',
    contacto: 'Contact',
    derechos: 'All rights reserved',
    nuevaPestana: '(opens in a new tab)',
    sinCanales: 'Not published yet',
    sistema: 'Identity system · edition 2.2',
    privacidad: 'Privacy notice',
  },

  privacidad: {
    etiqueta: 'PRIVACY',
    soloEspanol: 'This notice is published in Spanish, the language required by Mexican data protection law.',
  },

  ofertas: {
    etiqueta: 'TO GET STARTED',
    titulo: 'Two ways to ',
    acento: 'try us',
    tituloDespues: ' before a project.',
    desde: 'From {{precio}}',
    gratis: 'Free',
    revisionPcb: {
      titulo: 'PCB review',
      texto: 'Send us your KiCad project before manufacturing and get back a report with every finding: JLCPCB rules, footprints against the datasheet, decoupling, routing and the BOM (whether each part exists at LCSC and whether it is Basic or Extended). Once you apply the changes, we review it one more time. Redesign is not included. The price is fixed before we start.',
      boton: 'Request your review',
      mensaje: 'Hi, I want a review of my PCB before manufacturing it. My project is:',
    },
    diagnostico: {
      titulo: '30-min diagnosis',
      texto: 'A video call where you tell us your idea or what breaks today in your operation. We tell you what we would do first and what it would cost, no strings attached.',
      botonAgenda: 'Book 30 min',
      botonWhatsapp: 'Request your diagnosis',
      mensaje: 'Hi, I want to book the 30-min diagnosis. What I want to build or solve is:',
    },
  },

  laboratorio: {
    etiqueta: 'LAB',
    titulo: 'What we build on our ',
    acento: 'own initiative',
    tituloDespues: ' and publish in the open.',
    entradilla:
      'Nothing goes into the Lab without something you can check: a repository, a render, a demo or a figure. Every piece says where it stands, and what matures comes out as a named product, “by Ayemi”.',
    guiaEmi:
      'Each board has its design on GitHub and says which step it is on. Start with the one closest to what you want to learn.',

    placas: {
      etiqueta: 'LEARNING BOARDS · OPEN DESIGN',
      titulo: 'Chispa, Enlace and Impulso',
      entradilla:
        'Three boards to learn without wires, one per microcontroller family. The design is open: the KiCad project, the Gerbers, the BOM and the firmware are on GitHub. The name and the logo remain Ayemi’s.',
    },

    wabot: {
      etiqueta: 'OUR OWN SERVICE',
      titulo: 'WaBot, notifications over ',
      acento: 'WhatsApp',
      tituloDespues: '.',
      entradilla:
        'Reminders used to be sent one by one from a phone. Now any system schedules them with an HTTP request, and the panel shows what went out and to whom.',
      estadoRotulo: 'STATUS',
      estadoActual: 'Running for our own use, on a WhatsApp Web session',
      estadoSiguiente: 'Client version on the official WhatsApp Business API',
      medidasRotulo: 'MEASUREMENTS',
      medidas: [
        { que: 'Servers', valor: '2 VMs · 1 GB RAM each' },
        { que: 'Sender RAM', valor: 'about 170 MB, no browser' },
        { que: 'Compute', valor: 'Oracle Cloud free tier' },
        { que: 'Pace', valor: '1 message every 1.5–4 s' },
        { que: 'Ports open to the internet', valor: '0 (Cloudflare Tunnel)' },
      ],
      pilaRotulo: 'TECHNICAL STACK',
      documentacion: 'Read the API documentation',
      arquitecturaRotulo: 'HOW IT IS BUILT',
      arquitectura: [
        {
          capa: 'Panel',
          que: 'React on Vercel. The number is linked with a QR code, messages are sent or scheduled, and every send shows its result per number.',
        },
        {
          capa: 'Core',
          que: 'The API, the scheduled sends and the SQLite log, on an Oracle Cloud VM. It reaches the internet through Cloudflare Tunnel, with no open ports.',
        },
        {
          capa: 'Bridge',
          que: 'The two VMs live on different networks. The core reaches the sender through an SSH tunnel whose key can only open one port.',
        },
        {
          capa: 'Sender',
          que: 'A WhatsApp session with Baileys, no browser: 170 MB of RAM instead of the 500 of a Chromium. It sends in a queue, with pauses, and restarts itself.',
        },
      ],
      esperaTitulo: 'WhatsApp notifications for your business',
      esperaTexto:
        'For the business that sends its appointment, payment or order-ready reminders by hand today. Join the waiting list and we will tell you first, with the price, before we open it.',
      incluyeRotulo: 'WHAT IT INCLUDES',
      incluye: [
        'Your business number linked and monitored',
        'A panel to send, schedule and see what went out',
        'Connection to your calendar or your sales system',
        'API documentation and a handover session',
      ],
      nota: 'The client version will use the official WhatsApp Business API, not the WhatsApp Web session of our own version. That way your number is not at risk of being blocked.',
      boton: 'Join the waiting list',
      mensaje:
        'Hi, I want to join the WaBot waiting list for WhatsApp notifications. My business is:',
    },

    cierre: {
      titulo: 'Need something more specific? ',
      acento: 'We build it.',
    },

    anticipo: {
      wabot: 'WhatsApp notifications',
      boton: 'See the Lab',
    },
  },

  casos: {
    etiqueta: 'CASES',
    titulo: 'What we have already ',
    acento: 'delivered',
    tituloDespues: '.',
    entradilla:
      'Real work only. When it was built for another brand, that brand is named and marked as independent from Ayemi; what we do not publish without permission is its data, its code and its figures.',
    estudioEtiqueta: 'CASE STUDY · {{cliente}}',
    credito:
      'Website of {{cliente}}, a brand independent from Ayemi. Ayemi built it as a development supplier.',
    leerCaso: 'Read the case',
    otrosTitulo: 'Other delivered work',
    otrosEntradilla:
      'Smaller parts, each with its own sheet: what it solves, what it is built with and where to see it.',
    verFicha: 'See the sheet',
    cierre: 'Have something similar? Tell us your idea or what breaks today.',
  },

  proyectos: {
    etiqueta: 'PROJECTS',
    titulo: 'Projects you can ',
    acento: 'see working',
    tituloDespues: '.',
    entradilla:
      'Real work, with screenshots and video of what it does. Each project says whether it was built for a client or is an Ayemi demo project.',
    filtros: 'Filter projects',
    filtroTipo: 'TYPE',
    filtroStack: 'STACK',
    categorias: {
      tiendas: 'Stores',
      pagos: 'Payments',
      ia: 'AI',
      integraciones: 'Integrations',
      hardware: 'Hardware',
    },
    contador_one: '{{count}} project',
    contador_other: '{{count}} projects',
    grupos: {
      casos: 'Client cases',
      laboratorio: 'Lab projects',
    },
    demostrativo: 'DEMO PROJECT',
    vacioTitulo: 'No project matches these filters.',
    vacioTexto: 'Remove one to see more projects.',
    quitarFiltros: 'Clear filters',
    cifras: {
      publicados: 'published projects',
      laboratorio: 'lab demos',
      enCurso: 'more in the workshop',
    },
    masPiezas: '+{{count}}',
    filtroStackAbrir: 'Filter by technology',
    conVideo: '{{s}} s video',
    demoEnVivo: 'Live demo',
    demoGuiada: 'Guided demo',
    verProyecto: 'See the project',
    taller: {
      etiqueta: 'IN THE WORKSHOP',
      titulo: 'What we are ',
      acento: 'building',
      tituloDespues: '.',
      entradilla:
        'Projects with their code well along that do not have their page yet. When they do, they will show up above with video, screenshots and a demo.',
      estados: {
        staging: 'Demo in testing',
        construccion: 'Under construction',
      },
    },
  },

  caso: {
    etiqueta: 'CASE · {{cliente}}',
    problema: 'The problem',
    hicimos: 'What we did',
    resultado: 'Result',
    capturas: 'Screenshots',
    testimonio: 'Testimonial',
    pila: 'TECHNICAL STACK',
    mensajeWhatsapp: 'Hi, I saw the {{cliente}} case and have something similar in my operation.',
    demostrativo: 'Ayemi demo project',
    sinRelacion: 'Ayemi has no relationship with {{marca}}.',
    pruebalo: 'Try it',
    abrirDemo: 'Open the demo',
    usuarioPrueba: 'Test user',
    claveDePrueba: 'Test password',
    copiar: 'Copy',
    copiado: 'Copied',
    seReinicia: 'Demo reset: {{cada}}.',
    comoEstaHecho: 'How it is built',
    verCodigo: 'See the code',
    entregariamos: 'What we would deliver',
    entrega: [
      {
        titulo: 'Code in your name',
        texto: 'the repository and the infrastructure live in your accounts from day one.',
      },
      {
        titulo: 'Documentation',
        texto: 'how to install it, how to run it and how another team picks it up.',
      },
      {
        titulo: 'Handover',
        texto: 'a technical handover session and an operations document.',
      },
    ],
    cierreTitulo: 'Want it for your business?',
    cierreBoton: 'Message us on WhatsApp',
    mensajeProyecto: 'Hi, I saw «{{titulo}}» on {{dominio}} and want something like it for my business.',
    volver: 'All projects',
    verVideo: 'Watch the video',
    clienteEtiqueta: 'Client case',
    enEscritorio: 'On desktop',
    enTelefono: 'On the phone',
    anterior: 'Previous',
    siguiente: 'Next',
    demoGuiadaTitulo: 'We will show it to you live',
    demoGuiadaTexto:
      'This demo is not open to the public. Message us and we will walk you through it on a call, with test data.',
    demoGuiadaBoton: 'Ask for the guided demo',
    mensajeDemoGuiada: 'Hi, I saw «{{titulo}}» on {{dominio}} and I would like to see the guided demo.',
    codigoTitulo: 'The code',
    codigoSolicitud: 'The repository is not public. If you want to review it, ask us and we will walk through it with you.',
    codigoBoton: 'Ask for access to the code',
    mensajeCodigo: 'Hi, I saw «{{titulo}}» on {{dominio}} and I would like to review the code.',
    cierreEntradilla: 'We adapt it to your operation and hand it over documented, tested and in your name.',
  },

  confianza: {
    destacados: {
      titulo: 'Featured projects',
      verTodos: 'See all projects',
    },
    transparencia: {
      comprobada: 'Checked on',
    },
    preguntas: {
      etiqueta: 'FAQ',
      titulo: 'What people ask us before starting.',
      lista: [
        {
          p: 'How long does it take?',
          r: 'We give you a date range with the quote: a minimum, a maximum and the assumptions behind each. We deliver in short steps, so you see working progress before the end.',
        },
        {
          p: 'Is the code mine?',
          r: 'Yes. The repository, the infrastructure and the documentation are in your name from day one. If another team picks it up tomorrow, it has everything it needs.',
        },
        {
          /* Pending Brand Direction before production (log, T9). */
          p: 'What happens after delivery?',
          r: 'We close with a technical handover session and an operations document. If you want us to stay in charge afterwards, we agree on it in writing with its own scope.',
        },
        {
          p: 'Do you work with hardware?',
          r: 'Yes. We design electronic boards and hand you the editable KiCad project and the manufacturing files (Gerber, BOM, CPL). Hardware (/pcb) has the details.',
        },
        {
          p: 'How do you quote?',
          r: 'First we understand what you want to build. Then we send you an estimate with a range and the assumptions behind it; if the scope changes, the change is written down before we make it.',
        },
        {
          p: 'Are the demos client work?',
          r: 'No. Lab projects are Ayemi demo projects, built so you can try how we work. Client cases are listed separately and labelled as such.',
        },
        {
          /* Pending Brand Direction before production (log, T9). */
          p: 'Do we sign an NDA?',
          r: 'Yes. If your project needs it, we sign a non-disclosure agreement before you share the details.',
        },
        {
          p: 'How do I start?',
          r: 'Message us on WhatsApp or through the form with what you want to build. A short description is enough for the first conversation.',
        },
      ],
    },
  },

  enlaces: {
    // Approved by Dirección (manual 2.2, §1.11).
    claim: 'We build it.',
    claimAcento: "It's yours.",
    entradilla: 'Custom software, electronic boards and integrations, documented and in your name.',
    emi: "Hi, I'm Emi. Tell us what you want to build and we'll answer on WhatsApp.",
    redes: 'Ayemi on social media',
    mensajeWhatsapp: 'Hi, I saw you on social media and want to talk about a project.',
    mensaje: {
      titulo: 'Message us on WhatsApp',
      ayuda: 'Pick a topic, tell us your idea and the message opens ready in WhatsApp.',
      temaEtiqueta: 'Topic',
      temas: ['Custom software', 'Electronic board (PCB)', 'Integration or automation', 'Another idea'],
      ideaEtiqueta: 'Your idea',
      ideaPista: 'What you want to build, what it solves and when you need it.',
      nombreEtiqueta: 'Your name (optional)',
      nombrePista: 'Your name',
      saludo: 'Hi, Ayemi.',
      soy: "I'm {{nombre}}.",
      quiero: "I'd like to talk about: {{tema}}.",
      enviar: 'Send on WhatsApp',
      nota: 'We reply during business hours.',
    },
    accesos: {
      laboratorio: { titulo: 'Lab', texto: 'Open boards and what we build on our own initiative.' },
      pcb: { titulo: 'PCB design', texto: 'From schematic to manufacturing files.' },
      agenda: { titulo: '30-min diagnosis', texto: 'A video call to review your idea.' },
      youtube: { titulo: 'Our videos', texto: 'Guides and what we build, on YouTube.' },
      caso: { titulo: 'Case: ITA website', texto: 'A bilingual site for a services company.' },
      sitio: { titulo: 'Meet Ayemi', texto: 'What we build and how we work.' },
    },
    pie: 'Ayemi · Software and innovation factory',
  },

  video: {
    pausar: 'Pause the video',
    reproducir: 'Play the video',
  },

  quienEstaDetras: {
    titulo: 'Who is behind it',
  },

  cookies: {
    region: 'Cookie notice',
    texto: 'We use Google Analytics, Meta and Microsoft Clarity cookies to measure what works on this site. Your data and how to turn them off are in the',
    enlace: 'privacy notice',
    aceptar: 'Got it',
  },
};

i18n.use(initReactI18next).init({
  resources: {
    /* `viva`: portada de la propuesta 3.0 (Identidad viva), en src/viva/. */
    es: { translation: { ...es, viva: vivaEs } },
    en: { translation: { ...en, viva: vivaEn } },
  },
  lng: 'es',
  /* El español es el idioma primario de la marca, así que también es el
     respaldo: una clave sin traducir cae al castellano, no al inglés. */
  fallbackLng: 'es',
  /* Las listas de entregables se leen como array desde el componente. */
  returnObjects: true,
  interpolation: {
    escapeValue: false, // React ya protege contra inyección
  },
});

export default i18n;

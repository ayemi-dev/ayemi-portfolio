# Auditoría de contenido de la portada · diciembre 2026

- Rama: `identidad-viva` (sale de `refactor-2026-11`).
- Fecha: 2026-12-22.
- Base: inventario completo de la portada anterior (13 secciones, ≈ 2,000 palabras) contra el
  Manual de Identidad v2.2 y la propuesta de edición 3.0 «Identidad viva»
  (`Manual de identidad Ayemi/propuestas/edicion-3.0/Ayemi_Identidad_Viva_3.0.md`).
- Pregunta que guía cada fila: **¿esto le sirve a quien llega por primera vez con una idea, o
  le sirve a Ayemi para explicarse a sí misma?** Lo segundo se queda en el manual.

## Diagnóstico

1. **Se decía lo mismo muchas veces.** «Queda a tu nombre» aparecía unas 9 veces;
   «rango con mínimo, máximo y supuestos», 4; «sesión de entrega técnica», 4. El valor
   «Método» de Quiénes somos copiaba palabra por palabra el título y la entradilla de
   Cómo trabajamos.
2. **Se pegaba el manual tal cual.** Posicionamiento (≈ 350 palabras) era la tabla §1.7
   literal, en registro de documento estratégico. Quiénes somos era la tabla de valores
   §1.4. El bloque de Emi exponía el catálogo de expresiones y sus reglas de uso. La
   entradilla de Qué construimos explicaba la arquitectura de marca (§1.9): «todo se firma
   Ayemi».
3. **Se adjetivaba en vez de mostrar.** «Tecnologías que dominamos» y 52 logos de
   terceros, muchos sin ficha que los respalde. Es justo lo que el §1.11 pide no hacer, y es
   el patrón más reconocible de una landing de plantilla.
4. **Lo más propio estaba escondido.** Las nueve vistas de las tres placas, con sus cifras
   reales (componentes, vías, ERC/DRC), no salían en la portada. El claim
   «Lo construimos. Es tuyo.» solo vivía en `/enlaces`. La prueba «Estimaciones con rango»
   del §1.6 no se pintaba en ningún sitio.
5. **Emi hablaba como un SaaS que no existe** («tu primer proceso», «tu panel»).

## Qué se queda, qué se funde y qué sale

| Antes (sección) | Decisión | Ahora | Por qué |
|---|---|---|---|
| Portada `HeroProyectos` (video de ITA, Emi saludando) | **Se rehace** | `PortadaViva`: «Tienes una idea.» + enrutador de ideas + El Campo + Emi vivo | El titular era bueno y se conserva. Lo que no servía era que el único medio en movimiento fuera el sitio de un cliente. Ahora el visitante escribe su idea y ve por qué línea pasaría: la primera interacción ya es el servicio. |
| Qué construimos `Servicios` (4 columnas) | **Se rehace** | `BancoLineas`: pestañas con demo viva por línea | Las cuatro líneas se quedan (§1.9). Cada una se **muestra funcionando** (panel con KPI, registro de ejecuciones, paquetes entre sistemas, placa real) en vez de describirse. Sale la entradilla sobre arquitectura de marca. |
| Capacidad técnica `TechStack` (52 logos orbitando) | **Sale** | — | Adjetiva la propia capacidad (§1.11) y no tiene respaldo. La capacidad se demuestra en el banco con cifras de placas reales. |
| Cómo trabajamos `Metodo` | **Se funde** | `RutaMetodo`: 4 pasos con ilustración que cambia | Absorbe «Estimaciones con rango» (paso 2, con barra mínimo–máximo) y la entrega (paso 4, la llave en Cobre). Sale la máxima interna «El orden es anterior al talento». |
| Frente a las alternativas `Posicionamiento` | **Sale** | — | Era el manual pegado. Su única idea útil para el cliente (no depende de una sola persona; los archivos son tuyos) ya la cuentan la ruta y el cierre. |
| Entrega con llaves | **Se funde** | Paso 4 de la ruta + `CierreLlave` | Era la tercera repetición seguida. Ahora se dice una vez, como desenlace: «Lo construimos. Es tuyo.» |
| Transparencia (no se pintaba) | **Se reemplaza** | `SinCajasNegras` + modo planos | En vez de una sección vacía, la página **se abre**: el modo planos enseña la retícula, los tokens y quién decidió cada bloque (persona o agente de IA). Es la transparencia aplicada a la propia página. |
| Quiénes somos + Presentación de Emi | **Sale** (los archivos se conservan) | Una línea en el cierre: «Ayemi es una empresa familiar con valores firmes.» | La tabla de valores y el catálogo de Emi son documentación interna. Emi ya no se presenta: **acompaña** (portada, contacto) con microgestos. |
| Proyectos destacados (1 tarjeta) | **Se queda** | Igual, marcado como nodo de la traza | Es trabajo real entregado. Pendiente: con un solo caso, la rejilla promete más de lo que hay. |
| Para empezar `OfertasEntrada` | **Se queda** | Igual, con fondo profundo y nodo de la traza | Es la conversión de entrada. Sin Emi, porque hay precio (§4.7). Los precios siguen saliendo de `VITE_PRECIO_*`. |
| Laboratorio (anticipo) | **Se queda** | Igual | Pendiente: usar los renders de `public/pcb/`. |
| Preguntas frecuentes | **Se queda** | Igual | Pendiente: dos respuestas esperan a Dirección (P3 y P7), y P6 menciona demos del Laboratorio que aún no están publicadas. |
| Contacto | **Se queda** | Igual | El formulario y sus estados con Emi ya cumplían. |

## Resultado

- **Secciones visibles:** de 12 a 10. El orden sigue el circuito: idea → líneas → ruta →
  prueba → transparencia → entrada → laboratorio → dudas → llave → contacto.
- **Palabras visibles al recorrer la portada:** ≈ 1,150, frente a ≈ 2,000 antes. Las
  respuestas del enrutador y las demás pestañas solo aparecen al interactuar.
- **«A tu nombre»:** de unas 9 apariciones a 4 visibles sin interactuar: la entradilla de la
  portada, el paso 4 de la ruta, un principio de Sin cajas negras y la P2 de las preguntas,
  que está plegada. Hay 2 más, que aparecen solo al interactuar: el resultado del enrutador
  y la pestaña Plataformas. Cada una cumple un papel distinto (promesa, paso, principio,
  respuesta), en vez de repetirse seguidas.
- **Claim:** «Lo construimos. Es tuyo.» cierra la portada, con «Es tuyo.» en Cobre, el color
  de la materia (propuesta 3.0, §3.2).
- **Textos:** todos en `src/viva/textos.js` (es/en), mezclados en `i18n.js` bajo `viva.*`.
  Las claves antiguas siguen en `i18n.js` porque otras rutas (`/pcb`, `/enlaces`, `/casos`)
  aún las usan.
- **Componentes retirados de la portada:** `TechStack`, `Posicionamiento`, `QuienesSomos`,
  `PresentacionEmi`, `Metodo`, `Servicios`, `EntregaConLlaves`, `Transparencia` y
  `HeroProyectos`. **No se borraron**: se borran cuando Dirección apruebe la edición 3.0.

## Medición

- Evento nuevo `idea_enrutada` (GA4 `idea_enrutada`, Meta `IdeaEnrutada`), con la línea
  resultante. El clic a WhatsApp desde el enrutador lleva `origen: 'enrutador'` y el texto de
  la idea prellenado.
- Para comparar contra la portada anterior conviene mirar, durante dos semanas, la tasa de
  `clic_whatsapp` por sesión y el desplazamiento hasta `#contacto`.

## Pendientes de contenido

1. P3 y P7 de las preguntas frecuentes: decisión de Dirección.
2. «Quién está detrás» sigue apagado (`SITIO.mostrarQuienEstaDetras`).
3. Un solo caso publicado (ITA). La rejilla de destacados se ve vacía.
4. `AnticipoLaboratorio` no usa los renders de las placas.
5. P6 habla de demos del Laboratorio que no existen todavía.

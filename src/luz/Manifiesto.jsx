import { useTranslation } from 'react-i18next';

/**
 * Manifiesto · propuesta 4.0 (Luz y materia, §5.9 · IA con criterio, §1.12)
 *
 * Una sola frase a tamaño de escenario. Las palabras se encienden una a una
 * mientras la sección pasa por la pantalla: EfectosLuz pone --p (0 → 1) en la
 * sección y cada palabra lleva su posición --k. Lo resaltado va en luz.
 *
 * Accesibilidad: la frase completa está en el DOM como texto normal; las
 * palabras son <span> sin semántica. Con movimiento reducido --p no cambia
 * y la frase se ve entera (opacidad 1 por defecto).
 */

/** Parte la frase en palabras y marca las que caen dentro de un resalte. */
function palabras(frase, resaltes) {
  const marcas = new Array(frase.length).fill(false);
  resaltes.forEach((r) => {
    const i = frase.indexOf(r);
    if (i >= 0) marcas.fill(true, i, i + r.length);
  });
  const salida = [];
  const re = /\S+/g;
  let m;
  while ((m = re.exec(frase))) salida.push({ texto: m[0], luz: marcas[m.index] });
  return salida;
}

export const Manifiesto = () => {
  const { t } = useTranslation();
  const lista = palabras(t('viva.manifiesto.frase'), t('viva.manifiesto.resaltes'));

  return (
    <section
      id="manifiesto"
      data-desplaza=""
      className="relative isolate"
      style={{ paddingBlock: 'var(--ay-esp-16) var(--ay-esp-24)' }}
      aria-labelledby="manifiesto-etiqueta"
    >
      <div className="mx-auto max-w-xl" style={{ paddingInline: 'var(--ay-margen)' }}>
        <p
          id="manifiesto-etiqueta"
          className="luz-pildora px-4 py-2 font-mono text-etiqueta uppercase text-texto-suave"
        >
          <span className="luz-punto" aria-hidden="true" />
          {t('viva.manifiesto.etiqueta')}
        </p>
        <p className="mt-10 text-titulo-2 md:text-display-l">
          {lista.map((p, k) => (
            <span
              key={k}
              className={`luz-manifiesto-palabra ${p.luz ? 'luz-texto-luz' : ''}`}
              style={{ '--k': (k / lista.length).toFixed(3) }}
            >
              {p.texto}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

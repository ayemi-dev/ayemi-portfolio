import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/global.css';
import './i18n';
import App from './App.jsx';
import { precargarPaginaActual } from './rutasDiferidas';
import { iniciarMedicion } from './medicion/medicion';

// Solo en el navegador. Los scripts de terceros se cargan cuando la página ya
// cargó y el navegador está ocioso (ver medicion.js).
iniciarMedicion();

/**
 * Punto de entrada en el navegador.
 *
 * El build prerenderiza el HTML de cada ruta (ver `prerender.mjs`), así que aquí
 * hay que distinguir dos situaciones:
 *
 *   Con HTML previo ... se hidrata. El contenido ya está pintado y React solo
 *                       le engancha los escuchadores, así que no hay parpadeo.
 *                       Antes se descarga el trozo de la página de esta ruta
 *                       (ver `rutasDiferidas.jsx`): si la hidratación se
 *                       suspendiera esperándolo, una actualización temprana
 *                       haría que React tirara el HTML y montara de nuevo.
 *   Sin HTML previo ... se monta desde cero. Es el caso de `npm run dev` y de
 *   o con el de          las rutas que no se prerenderizan (llega el HTML de la
 *   otra ruta            portada; `data-ruta` lo delata).
 */

const raiz = document.getElementById('root');

const arbol = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

/* Sin la barra final, salvo en la raíz: «/pcb/» y «/pcb» son la misma ruta. */
const normalizar = (ruta) => (ruta.length > 1 ? ruta.replace(/\/+$/, '') : ruta);

/* El HTML previo solo sirve si se pintó para esta ruta. Las rutas que no se
   prerenderizan reciben el de la portada (reescritura de vercel.json):
   hidratarlas daría el error #418, así que se monta desde cero. */
const htmlDeEstaRuta =
  raiz.hasChildNodes() &&
  normalizar(raiz.dataset.ruta ?? '') === normalizar(window.location.pathname);

if (htmlDeEstaRuta) {
  precargarPaginaActual(window.location.pathname).then(() => {
    hydrateRoot(raiz, arbol);
  });
} else {
  raiz.replaceChildren();
  createRoot(raiz).render(arbol);
}

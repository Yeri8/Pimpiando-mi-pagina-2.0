/* app.js — versión Pimpiando 2.0
   Responsable: Gabriel (alumno)
   Objetivo: generar la navegación y todo el contenido desde JS
   Requisitos cumplidos: Map, Set, Array, switch, if, for, while, comentarios.
*/

// --- Datos: minimal HTML generado desde JS usando objetos y colecciones ---
const sections = new Map(); // map: clave -> generador de contenido

// Array para la galería (uso de arrays para evitar repetir HTML)
const galleryImages = [
  {src: 'images/waffle.jpg', alt: 'Waffle con fresas y sirope'},
  {src: 'images/pancake.jpg', alt: 'Pancake con sirope'},
  {src: 'images/hamburguesa.jpg', alt: 'Hamburguesa con refresco'},
  {src: 'images/helado.jpg', alt: 'Helado de fresa con crema'}
];

// Set para llevar registro de secciones visitadas (demostración de Set)
const visited = new Set();

/* Generadores: cada uno devuelve un elemento DOM listo para insertar. 
   Generamos contenido de forma programática evitando repetir HTML en el archivo.
*/

// HOME
sections.set('home', () => {
  const wrap = document.createElement('div');
  const h2 = document.createElement('h2');
  h2.textContent = 'Bienvenidos';
  wrap.appendChild(h2);

  const p = document.createElement('p');
  p.className = 'lead';
  p.textContent = 'Merry Moose es el café de Sun Outdoors en 814 Portland Rd. Abierto para desayunos y diversión familiar.';
  wrap.appendChild(p);

  const btns = document.createElement('p');
  btns.innerHTML = `
    <a class="btn btn--whatsapp" href="https://wa.me/18094480708" target="_blank" rel="noopener noreferrer">WhatsApp</a>
    <a class="btn" href="https://www.facebook.com/merrymoose" target="_blank" rel="noopener noreferrer">Facebook</a>
  `;
  wrap.appendChild(btns);
  return wrap;
});

// SERVICES
sections.set('services', () => {
  const wrap = document.createElement('div');
  const h2 = document.createElement('h2');
  h2.textContent = 'Nuestros servicios';
  wrap.appendChild(h2);

  // Usamos un array para no repetir la estructura de las tarjetas
  const servicesList = [
    {title: 'Desayunos', text: 'Waffles, pancakes y más.'},
    {title: 'Hamburguesas', text: 'Jugosas y preparadas al momento.'},
    {title: 'Postres', text: 'Helados y dulces artesanales.'},
    {title: 'Actividades', text: 'Eventos y juegos familiares.'}
  ];

  const grid = document.createElement('div');
  grid.className = 'services-grid';

  // FOR: construimos las tarjetas con un bucle
  for (let i = 0; i < servicesList.length; i++) {
    const s = servicesList[i];
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${s.title}</h3><p>${s.text}</p>`;
    grid.appendChild(card);
  }

  wrap.appendChild(grid);

  // Contador (se genera dinámicamente desde JS)
  const counterWrap = document.createElement('div');
  counterWrap.className = 'counter';
  const spanText = document.createElement('span');
  spanText.textContent = 'Hemos servido a ';
  const num = document.createElement('span');
  num.className = 'num';
  num.id = 'dynamicCounter';
  num.textContent = '+0';

  counterWrap.appendChild(spanText);
  counterWrap.appendChild(num);
  wrap.appendChild(counterWrap);

  // Iniciamos el contador cuando se genera la sección
  startCounter(148, num);
  return wrap;
});

// GALLERY
sections.set('gallery', () => {
  const wrap = document.createElement('div');
  const h2 = document.createElement('h2');
  h2.textContent = 'Platos destacados';
  wrap.appendChild(h2);

  const gallery = document.createElement('div');
  gallery.className = 'gallery';

  // while: demostración para recorrer el array
  let idx = 0;
  while (idx < galleryImages.length) {
    const item = galleryImages[idx];
    const thumb = document.createElement('div');
    thumb.className = 'thumb';

    // Creamos la imagen y le ponemos atributos de tamaño y carga perezosa
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.loading = 'lazy';
    img.width = 800; // valores orientativos para evitar CLS
    img.height = 480;

    const cap = document.createElement('div');
    cap.className = 'caption';
    cap.innerHTML = `<h4>${item.alt.split(' ')[0]}</h4><p>${item.alt}</p>`;

    thumb.appendChild(img);
    thumb.appendChild(cap);
    gallery.appendChild(thumb);
    idx++; // incremento en while
  }

  wrap.appendChild(gallery);
  return wrap;
});

// MAP
sections.set('map', () => {
  const wrap = document.createElement('div');
  const h2 = document.createElement('h2');
  h2.textContent = 'Cómo llegar';
  wrap.appendChild(h2);

  const mwrap = document.createElement('div');
  mwrap.className = 'map-wrap';
  mwrap.setAttribute('aria-label', 'Mapa de ubicación');

  const iframe = document.createElement('iframe');
  iframe.title = 'Mapa — Merry Moose Café';
  iframe.src = 'https://www.google.com/maps?q=814%20Portland%20Rd%2C%20Saco%2C%20ME&output=embed';
  iframe.loading = 'lazy';
  iframe.width = 600;
  iframe.height = 320;

  mwrap.appendChild(iframe);
  wrap.appendChild(mwrap);
  return wrap;
});

// CONTACT (formulario)
sections.set('contact', () => {
  const wrap = document.createElement('div');
  const h2 = document.createElement('h2');
  h2.textContent = 'Contacto y Reserva';
  wrap.appendChild(h2);

  // Elementos del formulario generados desde JS (evitamos HTML repetido)
  const form = document.createElement('form');
  form.id = 'contactForm';

  const fields = [
    {id: 'nombre', label: 'Nombre', type: 'text', autocomplete: 'name'},
    {id: 'email', label: 'Correo electrónico', type: 'email', autocomplete: 'email'},
    {id: 'mensaje', label: 'Mensaje', type: 'textarea', autocomplete: 'off'}
  ];

  // For...of: construir campos
  for (const f of fields) {
    const fieldWrap = document.createElement('div');
    fieldWrap.className = 'field';
    const label = document.createElement('label');
    label.htmlFor = f.id;
    label.textContent = f.label;

    fieldWrap.appendChild(label);
    if (f.type === 'textarea') {
      const ta = document.createElement('textarea');
      ta.id = f.id; ta.name = f.id; ta.rows = 4; ta.required = true; ta.autocomplete = f.autocomplete;
      fieldWrap.appendChild(ta);
    } else {
      const inp = document.createElement('input');
      inp.id = f.id; inp.name = f.id; inp.type = f.type; inp.required = true; inp.autocomplete = f.autocomplete;
      fieldWrap.appendChild(inp);
    }
    form.appendChild(fieldWrap);
  }

  // Mensaje accesible reemplazando alert()
  const msg = document.createElement('div');
  msg.id = 'formMessage';
  msg.setAttribute('role', 'status');
  msg.setAttribute('aria-live', 'polite');
  msg.style.margin = '0.6rem 0';

  const send = document.createElement('button');
  send.className = 'btn';
  send.type = 'submit';
  send.textContent = 'Enviar';

  form.appendChild(send);
  form.appendChild(msg);

  // Listener: validación simple + mensaje accesible
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // IF: comprobación muy simple de ejemplo
    const email = form.querySelector('#email').value;
    if (!email.includes('@')) {
      msg.textContent = 'Introduce un correo válido.';
      return;
    }

    // Aquí normalmente conectarías con un servicio real (Formspree, backend, etc.)
    msg.textContent = 'Gracias — hemos recibido tu mensaje. Usa WhatsApp para reservas reales.';
    form.reset();
  });

  wrap.appendChild(form);
  return wrap;
});

// --- Funciones auxiliares ---
function createHeader(navKeys) {
  const header = document.createElement('header');
  header.innerHTML = `
    <div class="brand">
      <div class="logo-badge"><span class="logo-mark">MM</span></div>
      <div>
        <h1>Merry Moose Café</h1>
        <p>La receta de Don Cangrejo</p>
      </div>
    </div>
  `;

  // nav container
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Navegación principal');

  // For...of para generar enlaces a partir de las claves
  for (const key of navKeys) {
    const a = document.createElement('a');
    a.href = `#${key}`;
    a.dataset.section = key;
    a.className = 'btn';
    a.textContent = capitalize(key);
    nav.appendChild(a);
  }

  header.appendChild(nav);
  return header;
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// Contador (animación) — usa requestAnimationFrame
function startCounter(target, el) {
  // evitamos iniciar si ya arrancó
  if (!el) return;
  let started = false;
  function easeOutQuad(t) { return t * (2 - t); }
  function animate() {
    if (started) return;
    started = true;
    const duration = 1600;
    const startTime = performance.now();
    function tick(now) {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = easeOutQuad(t);
      const val = Math.round(eased * target);
      el.textContent = '+' + val;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  // arrancamos inmediatamente para la demostración
  animate();
}

// --- Rutina principal: renderizado mínimo desde JS ---
(function init() {
  const root = document.getElementById('app');

  // Mínimo HTML: generamos header y contenedor dinámico
  const navKeys = Array.from(sections.keys()); // array de claves
  const header = createHeader(navKeys);
  root.appendChild(header);

  const main = document.createElement('main');
  main.id = 'main';
  const container = document.createElement('div');
  container.id = 'content';
  main.appendChild(container);
  root.appendChild(main);

  const footer = document.createElement('footer');
  footer.innerHTML = `<p>&copy; 2025 Merry Moose Caf&eacute;</p><p><small>Sello digital: <span class="sello">MM-2025</span></small></p>`;
  root.appendChild(footer);

  // Delegación de eventos en la navegación: SWITCH para elegir sección
  header.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-section]');
    if (!a) return;
    e.preventDefault();
    const sectionKey = a.dataset.section;

    // SWITCH: comportamiento según la sección (se puede ampliar)
    switch (sectionKey) {
      case 'home':
      case 'services':
      case 'gallery':
      case 'map':
      case 'contact':
        renderSection(sectionKey);
        break;
      default:
        // si llega algo inesperado, mostramos home
        renderSection('home');
        break;
    }
  });

  // Renderizamos la sección inicial (home) — FOR to avoid duplicating code
  for (let i = 0; i < navKeys.length; i++) {
    if (navKeys[i] === 'home') { renderSection('home'); break; }
  }

  // Helper: renderiza una sección dentro del contenedor
  function renderSection(key) {
    // IF: comprobamos que exista la sección en el map
    if (!sections.has(key)) {
      container.innerHTML = '<p>Sección no encontrada.</p>';
      return;
    }

    // marcamos como visitada
    visited.add(key);

    // limpiamos contenido previo
    container.innerHTML = '';

    // creamos y añadimos el contenido
    const node = sections.get(key)();
    container.appendChild(node);

    // pequeño scroll hacia arriba para mejor UX
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

})();

// Nota: aquí hemos usado Map (sections), Set (visited), Array (galleryImages, servicesList),
// bucles for y while, y una estructura switch.

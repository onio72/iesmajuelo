
const DATA = {
  "root": {
    "title": "Inicio",
    "items": [
      {
        "id": "eso",
        "title": "ESO",
        "icon": "🎒",
        "desc": "Educación Secundaria Obligatoria"
      },
      {
        "id": "bach",
        "title": "Bachillerato",
        "icon": "🎓",
        "desc": "Ciencias y Tecnología"
      },
      {
        "id": "fpb2",
        "title": "FPB2",
        "icon": "🛠️",
        "desc": "Formación Profesional Básica"
      },
      {
        "id": "tools",
        "title": "Herramientas",
        "icon": "🧪",
        "desc": "Simuladores y Utilidades"
      },
      {
        "id": "cdd",
        "title": "CDD",
        "icon": "💻",
        "desc": "Competencia Digital Docente"
      },
      {
        "id": "equipo",
        "title": "Equipo Directivo",
        "icon": "📋",
        "desc": "Gestión y Calendario"
      },
      {
        "id": "departamento",
        "title": "Departamento",
        "icon": "🏫",
        "desc": "Organización Interna"
      },
      {
        "id": "otros",
        "title": "Otros",
        "icon": "✨",
        "desc": "Recursos Variados"
      }
    ]
  },
  "eso": {
    "title": "ESO",
    "items": [
      {
        "id": "fq2", "course": 2,
        "title": "FQ 2º ESO",
        "icon": "🧪",
        "desc": "Física y Química"
      },
      {
        "id": "ing2", "course": 2, "title": "Inglés 2º ESO", "icon": "🇬🇧", "desc": "English · Choices 2"
      },
      {
        "id": "fr2", "course": 2,
        "title": "Francés 2º ESO",
        "icon": "🇫🇷",
        "desc": "Francés · Transit 2"
      },
      {
        "id": "tecnologia", "course": 2, "title": "Tecnología 2º ESO", "icon": "📏", "desc": "Dibujo técnico"
      },
      {
        "id": "gh2", "course": 2, "title": "Geografía e Historia 2º ESO", "icon": "🏰", "desc": "Geografía e Historia"
      },
      {
        "id": "mat2", "course": 2,
        "title": "Matemáticas 2º ESO",
        "icon": "📐",
        "desc": "Matemáticas"
      },
      {
        "id": "fq3", "course": 3,
        "title": "FQ 3º ESO",
        "icon": "⚗️",
        "desc": "Física y Química"
      },
      {
        "id": "fq4", "course": 4,
        "title": "FQ 4º ESO",
        "icon": "⚛️",
        "desc": "Física y Química"
      }
    ]
  },
  "bach": {
    "title": "Bachillerato",
    "items": [
      {
        "id": "fq1", "course": 1,
        "title": "FQ 1º Bach",
        "icon": "📚",
        "desc": "Física y Química"
      },
      {
        "id": "fi2", "course": 2,
        "title": "Física 2º Bach",
        "icon": "🌌",
        "desc": "Preparación PAU/EBAU"
      },
      {
        "url": "https://onio72.github.io/iesmajuelo/apuntes/fi2/index.html",
        "title": "Apuntes FI2", "course": 2,
        "icon": "📝",
        "desc": "Temas 1 al 5"
      }
    ]
  },
  "gh2": {"title":"Geografía e Historia 2º ESO","groups":[]},
  "ing2": {"title":"Inglés 2º ESO","groups":[]},
  "fr2": {
    "title": "Francés 2º ESO",
    "groups": []
  },
  "tecnologia": {"title":"Tecnología 2º ESO","groups":[]},
  "mat2": {
    "title": "Matemáticas 2º ESO",
    "groups": []
  },
  "fq2": {
    "title": "FQ 2º ESO",
    "groups": []
  },
  "fq3": {
    "title": "FQ 3º ESO",
    "groups": []
  },
  "fq4": {
    "title": "FQ 4º ESO",
    "groups": []
  },
  "fq1": {
    "title": "FQ 1º Bach",
    "groups": []
  },
  "fi2": {
    "title": "Física 2º Bach",
    "groups": []
  },
  "fpb2": {
    "title": "FPB 2",
    "groups": []
  },
  "tools": {
    "title": "Herramientas",
    "groups": []
  },
  "cdd": {
    "title": "CDD",
    "groups": []
  },
  "equipo": {
    "title": "Equipo Directivo",
    "groups": []
  },
  "departamento": {
    "title": "Departamento",
    "groups": []
  },
  "otros": {
    "title": "Otros",
    "groups": []
  }
};
const PATHS = {"gh2":"eso/gh2","root":"","eso":"eso","bach":"bach","fq1":"bach/fq1","fi2":"bach/fi2","fq2":"eso/fq2","fq3":"eso/fq3","fq4":"eso/fq4","fr2":"eso/fr2","ing2":"eso/ing2","mat2":"eso/mat2","tecnologia":"eso/tecnologia","fpb2":"fpb2","tools":"tools","cdd":"cdd","equipo":"equipo","departamento":"departamento","otros":"otros"};
const PARENT = {"gh2":"eso","eso":"root","bach":"root","fq2":"eso","fq3":"eso","fq4":"eso","fr2":"eso","ing2":"eso","mat2":"eso","tecnologia":"eso","fq1":"bach","fi2":"bach","fpb2":"root","tools":"root","cdd":"root","equipo":"root","departamento":"root","otros":"root"};
const ROOT = '/iesmajuelo/';
const TYPES = [['guiado','Aprendizaje guiado'],['practica','Práctica y evaluación interactiva'],['simulacion','Simulaciones y visualizaciones conceptuales'],['deduccion','Deducciones y desarrollos matemáticos'],['laboratorio','Laboratorios virtuales y herramientas científicas']];
const OTHER = [['repositorio','Repositorios y documentación'],['planificacion','Planificación y organización'],['procesos','Procesos y procedimientos'],['documentacion','Gestión documental'],['evaluacion','Evaluación y seguimiento'],['ocio','Ocio y entretenimiento']];
const esc = x => String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sectionUrl = id => ROOT+(PATHS[id]?PATHS[id]+'/':'');
const allLinks = g => g.sections ? g.sections.flatMap(s=>allLinks(s).map(l=>({...l,subgroup:[s.name,l.subgroup].filter(Boolean).join(' · ')}))) : (g.links||[]);
const catalogIds=Object.keys(DATA).filter(id=>!DATA[id].items);
const errors=new Set(); let current='root', view='temas', searching=false, loading=true;
function readSection(){const rel=decodeURIComponent(location.pathname).slice(ROOT.length).replace(/(?:^|\/)index\.html$/,'').replace(/\/$/,'');return Object.keys(PATHS).find(k=>PATHS[k]===rel)||'root'}
function validate(c,id){if(c.version!==1||!Array.isArray(c.groups))throw Error('Formato');const urls=new Set(),valid=new Set([...TYPES,...OTHER].map(t=>t[0]));for(const g of c.groups){if(typeof g.name!=='string'||Array.isArray(g.links)===Array.isArray(g.sections))throw Error('Grupo');for(const l of allLinks(g)){if(typeof l.name!=='string'||typeof l.url!=='string'||!/^https:\/\//.test(l.url)||urls.has(l.url)||!valid.has(l.didactica))throw Error('Recurso '+l.name);urls.add(l.url)}}return c.groups}
async function load(id){try{const r=await fetch(sectionUrl(id)+'recursos.json?_catalogo='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);DATA[id].groups=validate(await r.json(),id);errors.delete(id)}catch(e){errors.add(id);console.error(id,e)}}
function resourceAttributes(href) {
  const url = new URL(href, location.origin);
  const local = url.origin === location.origin && url.pathname.startsWith(ROOT);
  const behavior = local ? ' data-recurso' : ' target="_blank" rel="noopener"';
  return 'href="' + esc(href) + '"' + behavior;
}

function links(items) {
  return '<div class="links-grid">' + items.map(item => {
    const title = item.description ? ' title="' + esc(item.description) + '"' : '';
    return `<a class="link-item" ${resourceAttributes(item.url)}${title}>${esc(item.name)}</a>`;
  }).join('') + '</div>';
}

// Solo durante la navegación se envía el origen. El enlace original se puede
// copiar directamente. Cada pestaña recibe su propia vista del índice.
function passMenu(event) {
  const link = event.target.closest('a[data-recurso]');
  if (!link || event.defaultPrevented || event.button > 1 || event.altKey) return;
  const href = link.getAttribute('href');
  const menu = new URL(urlFor(current, route()), location.origin);
  if (searching) menu.searchParams.set('buscar', document.getElementById('searchInput').value);
  link.hash = new URLSearchParams({menu: menu.pathname + menu.search + menu.hash}).toString();
  setTimeout(() => link.setAttribute('href', href), 0);
}

function resourceKey(url) {
  const {pathname, search} = new URL(url, location.origin);
  return pathname.replace(/index\.html$/, '').replace(/\/pages\/[^/]+\.html$/, '/')
    .replace('/eso/fq2/metodo_cientifico/material_lab/', '/fq2/material_lab/') + search;
}

function locateResource() {
  const requested = route().startsWith('recurso=');
  const ref = requested ? ROOT + new URLSearchParams(route()).get('recurso') : document.referrer;
  if (!ref) return;
  const key = resourceKey(ref);
  const link = Array.from(document.querySelectorAll('a[data-recurso]')).find(a => resourceKey(a.href) === key);
  if (requested) {
    const path = link?.closest('details')?.dataset.path || '';
    history.replaceState(history.state, '', urlFor(current, path));
    syncAccordion();
  }
  if (link && link.getClientRects().length) {
    link.focus({preventScroll:true});
    link.scrollIntoView({block:'center'});
  }
}

// Los directorios existentes identifican las materias. El fragmento identifica
// la rama abierta sin pedir al servidor de GitHub Pages una ruta adicional.
const route = () => location.hash.slice(1);
const urlFor = (id, path='') => sectionUrl(id) + (path ? '#' + path : '');
const courseTitle = (stage, n) => n + '.º de ' + DATA[stage].title;
const activeIn = (path, branch) => path === branch || path.startsWith(branch + '/');
const parentPath = path => path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : '';

function navigateTo(id) {
  location.assign(sectionUrl(id));
}

function breadcrumbs() {
  const trail = [];
  for (let id = current; id; id = PARENT[id]) {
    trail.unshift([DATA[id].title, sectionUrl(id)]);
    const stage = PARENT[id];
    const course = DATA[stage]?.items?.find(item => item.id === id)?.course;
    if (course) trail.unshift([courseTitle(stage, course), urlFor(stage, 'curso/' + course)]);
  }
  return trail;
}

function goBack() {
  const trail = breadcrumbs();
  const path = route();
  if (path || searching) {
    const parent = parentPath(path);
    openRoute(searching ? path : (parent === 'tema' || parent === 'curso' ? '' : parent));
  } else {
    location.assign(trail[trail.length - 2]?.[1] || ROOT);
  }
}

// No depender de la posición del tema ni de los números de sus epígrafes.
// Al renombrar un apartado se puede conservar su valor anterior en "slug".
function segment(group) {
  return (group.slug || group.name).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/^\d+(?:\.\d+)*\.\s+/, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'apartado';
}

function accordionItem(path, name, count, body, nested=false) {
  return `<details class="${nested ? 'fi2-section' : 'fi2-topic'}" data-path="${esc(path)}">
    <summary><span>${esc(name)}</span><span class="fi2-count">${count}</span></summary>
    <div class="fi2-topic-body">${body}</div></details>`;
}

function cards(items) {
  return '<div class="grid">' + items.map(item =>
    `<a class="card" style="text-decoration:none;color:inherit" ${item.url ? resourceAttributes(item.url) : 'href="' + esc(sectionUrl(item.id)) + '"'}>
      <div class="card-icon">${esc(item.icon)}</div><h2>${esc(item.title)}</h2><p>${esc(item.desc)}</p></a>`
  ).join('') + '</div>';
}

function renderItems(items) {
  if (current === 'root') return cards(items);
  const courses = [...new Set(items.map(item => item.course))];
  return '<div class="fi2-accordion">' + courses.map(n => {
    const group = items.filter(item => item.course === n);
    return accordionItem('curso/' + n, courseTitle(current, n),
      group.length + (group.length === 1 ? ' entrada' : ' entradas'), cards(group));
  }).join('') + '</div>';
}

const headings = {
  'Campo gravitatorio':'Tema 1 · Campo gravitatorio',
  'Vibraciones y ondas':'Tema 2 · Vibraciones y ondas',
  'Interacción electromagnética':'Tema 3 · Interacción electromagnética'
};
const resourceCount = n => n + (n === 1 ? ' recurso' : ' recursos');

function themes(groups, parent='tema') {
  const used = new Set();
  return groups.map(group => {
    const base = segment(group);
    let key = base;
    for (let i=2; used.has(key); i++) key = base + '-' + i;
    used.add(key);
    const path = parent + '/' + key;
    const name = current === 'fi2' && parent === 'tema' && Object.hasOwn(headings, group.name)
      ? headings[group.name] : group.name;
    const body = group.sections ? themes(group.sections, path) : links(group.links);
    return accordionItem(path, name, resourceCount(allLinks(group).length), body, parent !== 'tema');
  }).join('');
}

function renderGroups(groups) {
  const admin = ['cdd','equipo','departamento','otros'].includes(current);
  const types = admin ? OTHER : TYPES;
  const selector = `<div class="fi2-view-switch" role="group" aria-label="Clasificación">
    <button type="button" aria-pressed="${view === 'temas'}" onclick="openRoute('')">${admin ? 'Por ámbitos' : 'Por temas'}</button>
    <button type="button" aria-pressed="${view === 'funciones'}" onclick="openRoute('funcion')">${admin ? 'Por función' : 'Por función didáctica'}</button>
  </div>`;
  const flat = groups.flatMap(allLinks);
  const body = view === 'temas' ? themes(groups) : types.map(([id, name]) => {
    const items = flat.filter(link => link.didactica === id);
    return items.length ? accordionItem('funcion/' + id, name, resourceCount(items.length), links(items)) : '';
  }).join('');
  return selector + '<div class="fi2-accordion">' + body + '</div>';
}

function openRoute(path) {
  if (path !== route()) history.pushState(null, '', urlFor(current, path));
  restoreRoute();
}

function restoreRoute() {
  const nextView = activeIn(route(), 'funcion') ? 'funciones' : 'temas';
  const refresh = searching || nextView !== view;
  document.getElementById('searchInput').value = '';
  searching = false;
  view = nextView;
  if (refresh) render();
  else syncAccordion();
}

function syncAccordion() {
  const path = route();
  let selected;
  for (const item of document.querySelectorAll('details[data-path]')) {
    item.open = activeIn(path, item.dataset.path);
    if (item.open) selected = item;
  }
  const label = selected?.querySelector('summary > span')?.textContent;
  document.title = [label, DATA[current].title, 'Recursos IA'].filter(Boolean).join(' · ');
  if (!selected) return;
  const summary = selected.querySelector('summary');
  const top = document.querySelector('header').getBoundingClientRect().bottom + 12;
  const rect = summary.getBoundingClientRect();
  if (rect.top < top || rect.bottom > innerHeight - 80) window.scrollBy(0, rect.top - top - 10);
}

// El evento nativo también funciona con teclado. Los cambios al restaurar la
// URL o cerrar ramas hermanas ya coinciden con la ruta y no crean historial.
function onToggle(event) {
  const item = event.target;
  if (!item.isConnected || !item.matches('details[data-path]')) return;
  const path = item.dataset.path;
  if (item.open === activeIn(route(), path)) return;
  const parent = item.parentElement.closest('details[data-path]');
  openRoute(item.open ? path : parent?.dataset.path || (view === 'funciones' ? 'funcion' : ''));
}

function render() {
  if (searching) return;
  const data = DATA[current];
  document.getElementById('backBtn').classList.toggle('hidden', current === 'root');
  document.getElementById('breadcrumbs').innerHTML = breadcrumbs().map(([title, url]) =>
    `<a class="breadcrumb-item" href="${esc(url)}">${esc(title)}</a>`
  ).join('<span class="breadcrumb-sep">/</span>');
  let html = '';
  if (data.items) {
    html = renderItems(data.items);
  } else {
    html = '<h1 class="resource-section-title">' + esc(data.title) + '</h1>';
    if (errors.has(current)) html += '<p role="alert">No se pudo actualizar el catálogo. <button onclick="location.reload()">Reintentar</button></p>';
    else if (loading && !data.groups.length) html += '<p role="status">Cargando recursos…</p>';
    else html += renderGroups(data.groups);
  }
  document.getElementById('app').innerHTML = '<div class="view-container">' + html + '</div>';
  syncAccordion();
}

function handleSearch(){const q=document.getElementById('searchInput').value.trim().toLocaleLowerCase('es');searching=q.length>=2;if(!searching){render();return}const found=catalogIds.flatMap(id=>DATA[id].groups.flatMap(g=>allLinks(g).filter(l=>[l.name,g.name,l.subgroup,DATA[id].title].some(x=>String(x||'').toLocaleLowerCase('es').includes(q))).map(l=>({...l,name:l.name+' · '+DATA[id].title}))));document.getElementById('breadcrumbs').textContent='Resultados de: '+q;document.getElementById('app').innerHTML='<div class="view-container"><p role="status">'+found.length+' recursos'+(loading?' · actualizando catálogos…':'')+(errors.size?' · algunos catálogos no disponibles':'')+'</p>'+links(found)+'</div>'}

async function init() {
  current = readSection();
  const url = new URL(location.href);
  url.searchParams.delete('_catalogo');
  const query = url.searchParams.get('buscar');
  if (query) {
    document.getElementById('searchInput').value = query;
    url.searchParams.delete('buscar');
  }
  url.pathname = sectionUrl(current);
  if (url.href !== location.href) history.replaceState(null, '', url);
  view = activeIn(route(), 'funcion') ? 'funciones' : 'temas';
  loading = true;
  handleSearch();
  if (DATA[current].items && !searching) locateResource();
  if (catalogIds.includes(current)) {
    await load(current);
    if (searching) handleSearch();
    else {
      render();
      locateResource();
    }
  }
  // Las descargas del buscador no deben reiniciar el desplegable activo.
  await Promise.all(catalogIds.filter(id => id !== current).map(load));
  loading = false;
  if (searching) {
    handleSearch();
    if (query) locateResource();
  }
  else if (DATA[current].groups?.length === 0) render();
}
const app = document.getElementById('app');
app.addEventListener('toggle', onToggle, true);
app.addEventListener('click', passMenu);
app.addEventListener('auxclick', passMenu);
window.addEventListener('hashchange', restoreRoute);
window.addEventListener('DOMContentLoaded', init);
window.addEventListener('pageshow', event => { if (event.persisted) init(); });

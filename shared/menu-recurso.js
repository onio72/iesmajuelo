// Navegación de la edición web de los recursos de IES El Majuelo.
(() => {
  'use strict';
  const root = '/iesmajuelo/';
  if (window.self !== window.top || !location.pathname.startsWith(root) ||
      document.querySelector('[data-menu-recurso]')) return;

  // Las actividades comparten el origen con otras páginas. El destino solo
  // puede ser un índice local, incluso si se abre un enlace modificado.
  const indexPath = /^\/iesmajuelo\/(?:(?:eso|bach)\/(?:[a-z0-9_-]+\/)?|(?:tools|otros|departamento|equipo|fpb2|cdd)\/)?$/;
  function menuURL(value) {
    if (!value) return null;
    try {
      const url = new URL(value, location.origin);
      if (url.origin !== location.origin || url.username || url.password || !indexPath.test(url.pathname)) return null;
      return url;
    } catch {
      return null;
    }
  }

  // El fragmento se consume una vez. Al recargar se recupera con el historial
  // de esta pestaña y la dirección que se copia sigue siendo la de la actividad.
  function originMenu() {
    if (!location.hash.startsWith('#menu=')) return menuURL(window.history.state?.menuRecurso);
    const menu = menuURL(new URLSearchParams(location.hash.slice(1)).get('menu'));
    const state = {...window.history.state, menuRecurso: menu?.href};
    window.history.replaceState(state, '', location.pathname + location.search);
    return menu;
  }

  // Al entrar directamente, el propio catálogo buscará el tema vigente.
  function defaultMenu() {
    const path = location.pathname.slice(root.length);
    if (path.startsWith('apuntes/fi2/')) return new URL(root + 'bach/#curso/2', location.origin);
    const [stage, subject] = path.split('/');
    const special = {departamentoFQ: 'departamento', fidos: 'bach/fi2'};
    const section = ['bach', 'eso'].includes(stage) ? stage + '/' + subject : special[stage] || stage;
    const url = menuURL(root + section + '/') || new URL(root, location.origin);
    url.hash = 'recurso=' + encodeURIComponent(path + location.search);
    return url;
  }

  const menu = originMenu() || defaultMenu();
  const existing = Array.from(document.querySelectorAll('a[href]')).find(link => {
    const url = new URL(link.href, location.href);
    return (url.origin === location.origin || url.origin === 'https://onio72.github.io') &&
      indexPath.test(url.pathname.replace(/index\.html$/, '')) &&
      /←|volver|índice|recursos de física/i.test(link.textContent);
  });
  const link = existing || document.createElement('a');
  link.id ||= 'volver-menu-recurso';
  link.setAttribute('data-menu-recurso', '');
  link.href = menu.href;
  link.textContent = '← Volver al menú';
  link.title = menu.searchParams.has('buscar') ? 'Volver a los resultados de la búsqueda' : 'Volver al apartado de origen';
  link.target = '_self';
  const style = document.createElement('style');
  style.textContent = `
    a[data-menu-recurso]:focus-visible { outline:3px solid #2563eb; outline-offset:3px }
    a.menu-recurso-enlace {
      box-sizing:border-box; display:inline-flex; align-items:center; justify-content:center;
      padding:6px 10px; min-height:32px; border:1px solid #94a3b8; border-radius:8px;
      color:#17365c; background:#f8fafc; font:600 14px/1.3 system-ui,sans-serif;
      white-space:nowrap; text-decoration:none; letter-spacing:normal; text-transform:none;
      vertical-align:middle; flex:none; margin:0;
    }
    a.menu-recurso-enlace:hover { color:#1e40af; background:#eff6ff; border-color:#2563eb }
    @media(max-width:480px) { a.menu-recurso-enlace {font-size:12px; padding:6px 8px} }
    @media print { [data-menu-recurso] {display:none!important} }
  `;
  document.head.append(style);
  if (existing && !existing.closest('details') && !existing.parentElement.matches('main > p')) return;

  link.classList.add('menu-recurso-enlace');
  const tools = document.querySelector('.recurso-ayuda-tools');
  const title = document.querySelector('h1');
  const header = document.querySelector('header');
  if (tools) {
    // Algunos cuestionarios ocultan las ayudas al empezar el intento.
    if (location.pathname.includes('/nodos_vientres/')) tools.before(link);
    else tools.prepend(link);
    if (location.pathname.includes('/deduccion_mcu_mas/')) {
      header.style.height = 'auto';
      header.style.flexBasis = 'auto';
    }
    const panel = document.querySelector('#controls');
    if (panel && location.pathname.endsWith('/FQ2_simulador_materia_v12.html')) {
      panel.prepend(tools);
      tools.style.marginBottom = '6px';
    }
  } else if (location.pathname.startsWith(root + 'otros/navidasp/')) {
    document.body.prepend(link);
  } else if (header?.querySelector('#info') && !header.querySelector('.scoreboard')) {
    const info = header.querySelector('#info');
    info.before(link);
    if (getComputedStyle(info.parentElement).display === 'flex') info.parentElement.style.flexWrap = 'wrap';
  } else if (title) {
    title.before(link);
  } else {
    document.body.prepend(link);
  }
})();

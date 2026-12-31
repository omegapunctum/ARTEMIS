(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const host = byId('startup-status');
  const root = document.documentElement;
  root.lang = new URL(location.href).searchParams.get('lang') === 'ru' ? 'ru' : 'en';
  let phase = 'scripts', timer;
  const labels = {
    en:{scripts:'Loading workspace scripts…',data:'Loading local workspace data…',map:'Starting the globe…',
      waiting:'Still loading. If this continues, check your connection.',
      heading:'ARTEMIS could not load',help:'Check your connection and try again. Your current link will stay the same.',retry:'Try again'},
    ru:{scripts:'Загружаем приложение…',data:'Загружаем данные…',map:'Открываем карту…',
      waiting:'Загрузка занимает больше времени, чем обычно. Проверьте соединение.',
      heading:'Не удалось загрузить ARTEMIS',help:'Проверьте соединение и попробуйте ещё раз. Текущая ссылка сохранится.',retry:'Повторить загрузку'}
  };
  host.textContent = labels[root.lang].scripts;
  byId('startup-retry').addEventListener('click',() => location.reload());
  function fail(message) {
    if (root.dataset.artemisBoot === 'failed') return;
    clearTimeout(timer);
    root.dataset.artemisBoot = 'failed';
    host.hidden = true;
    const copy = labels[root.lang];
    byId('startup-heading').textContent = copy.heading;
    byId('startup-help').textContent = copy.help;
    byId('startup-retry').textContent = copy.retry;
    // Keep the first cause in the existing evidence channel even in reader mode.
    byId('startup-diagnostic').textContent = message;
    byId('startup-diagnostic').hidden = new URL(location.href).searchParams.get('inspectData') !== '1';
    byId('fatal-error').hidden = false;
    byId('startup-retry').focus();
  }
  window.ARTEMIS_STARTUP = Object.freeze({
    phase(value) {if (root.dataset.artemisBoot === 'failed') return; phase = value; host.textContent = labels[root.lang][value] || value;},
    fail,
    ready() {if (document.documentElement.dataset.artemisBoot === 'failed') return; clearTimeout(timer); document.documentElement.dataset.artemisBoot = 'ready'; host.hidden = true;}
  });
  document.documentElement.dataset.artemisBoot = 'loading';
  window.addEventListener('error',event => {
    if (document.documentElement.dataset.artemisBoot === 'ready') return;
    if (event.target?.tagName === 'SCRIPT') fail(`local script unavailable: ${event.target.getAttribute('src')}`);
    else if (event.message) fail(event.message);
  },true);
  window.addEventListener('unhandledrejection',event => {
    if (document.documentElement.dataset.artemisBoot !== 'ready') fail(event.reason?.message || String(event.reason));
  });
  timer = setTimeout(() => {
    host.hidden = false;
    const copy = labels[root.lang];
    host.textContent = `${copy[phase]} ${copy.waiting}`;
  },20000);
})();

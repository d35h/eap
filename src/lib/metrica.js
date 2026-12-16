// Page hits for Yandex Metrica. The counter is set up in index.html with
// `defer: true`, which means it sends nothing on its own: in a single-page app
// only the first load is a real page load, so every page the visitor sees -
// the first one included - is reported from here, on each route change.
//
// Off the production host index.html never defines `ym`, so this does nothing.

export const METRICA_ID = 115151540;

let lastUrl = null;

export function trackPageview(url, win = window) {
  if (typeof win.ym !== 'function' || url === lastUrl) return;
  const referer = lastUrl ?? win.document.referrer;
  lastUrl = url;
  win.ym(METRICA_ID, 'hit', url, { title: win.document.title, referer });
}

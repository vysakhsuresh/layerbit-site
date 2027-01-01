/* Layerbit service worker: makes the site installable and usable offline.
 *
 * - Page navigations go network-first (so you always get the latest page)
 *   and fall back to the cached copy, then to offline.html.
 * - Same-origin assets (css, js, fonts, images) are served from cache while
 *   a fresh copy is fetched in the background (stale-while-revalidate).
 *   Pages link css and js as file.css?v=<content hash>, so a changed file has
 *   a new URL that is fetched from the network, never served stale; the
 *   previous copy of that file is dropped when the new one is stored.
 * - Cross-origin requests (ads, analytics, Google Fonts) are never cached
 *   or touched; they pass straight through.
 * - On a 'warm' message (sent by the kernel once a day, never with Data
 *   Saver on) every tool page, its versioned scripts and styles and the
 *   WebAssembly modules are fetched into the cache, so the whole site works
 *   offline. build.py writes that list (PRECACHE) and the cache VERSION.
 * Nothing here reads request bodies or tool input. */
/* BUILD:PRECACHE:BEGIN */
var VERSION = 'lb-44f4469673';
var PRECACHE = ["./","css/base.css?v=db9e1ae689","css/tool.css?v=302607360a","fonts/fira-code-latin-ext.woff2","fonts/fira-code-latin.woff2","fonts/space-grotesk-latin-ext.woff2","fonts/space-grotesk-latin.woff2","index.html","js/engines/b64.js?v=97ab33417b","js/engines/batch.js?v=1363af5b8b","js/engines/codes.js?v=f4bb759cd3","js/engines/color.js?v=5a9766b8e9","js/engines/cron.js?v=947579cf05","js/engines/csv.js?v=a12cd5e854","js/engines/datecalc.js?v=532b9f0f4c","js/engines/diff.js?v=0f51610a79","js/engines/epochs.js?v=02256ca3e4","js/engines/flow.js?v=6abb8b47d3","js/engines/flowops.js?v=a65cd38eb7","js/engines/hashx.js","js/engines/hashx.js?v=e959209a68","js/engines/ids.js?v=18ac6b92f6","js/engines/ipplan.js?v=fad8decbe1","js/engines/json.js","js/engines/json.js?v=86cd01918c","js/engines/jsonx.js","js/engines/jsonx.js?v=242493d1d5","js/engines/jwt.js?v=0c9a788c7c","js/engines/layerlink.js?v=01bfbc419e","js/engines/logs.js","js/engines/logs.js?v=a5a58a058d","js/engines/lossless-json.js?v=347cc8c57c","js/engines/mdexport.js?v=6d9c4016e8","js/engines/numbase.js?v=46c5886a2c","js/engines/palette.js?v=67ece46d6a","js/engines/password.js?v=376673c1d7","js/engines/pintae-codes.js?v=cdce1dbb71","js/engines/pintae.js?v=8fbe9ae1f2","js/engines/regex.js?v=e317ece917","js/engines/rxdebug.js?v=8bdc0f2bc4","js/engines/rxengines.js?v=ab33c7a0d6","js/engines/sqlx.js?v=e1626a1323","js/engines/stream.js","js/engines/stream.js?v=6cc077e9b0","js/engines/tabular.js?v=ffb7007f08","js/engines/tax.js?v=be21f90841","js/engines/textcase.js?v=365f74d8e3","js/engines/tz.js?v=0b05fcc5e9","js/engines/xmlv.js?v=61eef8b95a","js/engines/zip.js?v=6c7282559a","js/kernel.js?v=21866e79bd","js/md5.js?v=297f9275ab","js/shared.js?v=5acd50b56f","js/ui/virtual.js?v=179fe7f853","js/vendor/JsBarcode.all.min.js?v=09e8c4e5a1","js/vendor/ajv.min.js","js/vendor/bwip-js.min.js","js/vendor/cronstrue.min.js?v=ab14cc655f","js/vendor/date-holidays.min.js","js/vendor/diff.min.js?v=16e3e29d0c","js/vendor/eff-wordlist.js?v=a4dfd336c1","js/vendor/firebase/firebase-app-compat.js?v=11818367a8","js/vendor/firebase/firebase-database-compat.js?v=6492be8d4e","js/vendor/fontoxpath.min.js","js/vendor/gst/hsn-sac.json","js/vendor/hash-wasm.min.js","js/vendor/highlight.min.js","js/vendor/jmespath.min.js","js/vendor/js-yaml.min.js","js/vendor/js-yaml.min.js?v=efb688a44f","js/vendor/jsQR.min.js?v=bb3dfb0359","js/vendor/jsonquery.min.js","js/vendor/katex/fonts","js/vendor/katex/fonts/KaTeX_AMS-Regular.woff2","js/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2","js/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2","js/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2","js/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2","js/vendor/katex/fonts/KaTeX_Main-Bold.woff2","js/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2","js/vendor/katex/fonts/KaTeX_Main-Italic.woff2","js/vendor/katex/fonts/KaTeX_Main-Regular.woff2","js/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2","js/vendor/katex/fonts/KaTeX_Math-Italic.woff2","js/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2","js/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2","js/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2","js/vendor/katex/fonts/KaTeX_Script-Regular.woff2","js/vendor/katex/fonts/KaTeX_Size1-Regular.woff2","js/vendor/katex/fonts/KaTeX_Size2-Regular.woff2","js/vendor/katex/fonts/KaTeX_Size3-Regular.woff2","js/vendor/katex/fonts/KaTeX_Size4-Regular.woff2","js/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2","js/vendor/katex/katex.min.css","js/vendor/katex/katex.min.js","js/vendor/katex/katex.min.js","js/vendor/lucide.min.js?v=6e308ba533","js/vendor/marked-footnote.umd.js?v=e4a850fe7b","js/vendor/marked.umd.js","js/vendor/marked.umd.js?v=baf7b03230","js/vendor/mermaid.min.js","js/vendor/node-sql-parser.min.js","js/vendor/onig/onig.wasm","js/vendor/purify.min.js","js/vendor/purify.min.js?v=4d4b3b0fec","js/vendor/qrcode-generator.min.js?v=e94b3c07bd","js/vendor/schemas/compose-spec.json","js/vendor/schemas/github-workflow.json","js/vendor/schemas/k8s-configmap.json","js/vendor/schemas/k8s-cronjob.json","js/vendor/schemas/k8s-daemonset.json","js/vendor/schemas/k8s-deployment.json","js/vendor/schemas/k8s-ingress.json","js/vendor/schemas/k8s-job.json","js/vendor/schemas/k8s-pod.json","js/vendor/schemas/k8s-secret.json","js/vendor/schemas/k8s-service.json","js/vendor/schemas/k8s-statefulset.json","js/vendor/smol-toml.min.js","js/vendor/sqids.min.js?v=68985934e5","js/vendor/sql-formatter.min.js","js/vendor/sql-formatter.min.js?v=a6f61ecf76","js/vendor/wasm/jq.js","js/vendor/wasm/jq.wasm","js/vendor/wasm/regex-go.wasm","js/vendor/wasm/regex-rust.wasm","js/vendor/wasm/selftest.wasm","js/vendor/xlsx.full.min.js","js/vendor/xlsx.full.min.js?v=06b0589566","js/vendor/xmllint/index-browser.mjs","js/vendor/xmllint/xmllint-browser.mjs","js/vendor/xmllint/xmllint.wasm","js/vendor/xslt-polyfill.min.js","js/vendor/yaml.min.js","main.js?v=fbf2993c89","manifest.json","offline.html","tools/api-automation.html","tools/app-development.html","tools/base64.html","tools/color-converter.html","tools/cron-generator.html","tools/csv-to-json.html","tools/custom-scripts.html","tools/date-calculator.html","tools/erp-development.html","tools/flow.html","tools/hash-generator.html","tools/html-escape-unescape.html","tools/json-to-table.html","tools/json-validator.html","tools/jwt-decoder.html","tools/layerlink-sharer.html","tools/layerlink-viewer.html","tools/log-analyzer.html","tools/markdown-preview.html","tools/number-base-converter.html","tools/password-generator.html","tools/pint-ae-checker.html","tools/portfolio-design.html","tools/qr-barcode.html","tools/regex-tester.html","tools/sql-formatter.html","tools/static-sites.html","tools/subnet-calculator.html","tools/text-case-converter.html","tools/text-diff-checker.html","tools/time-zone-converter.html","tools/timestamp-converter.html","tools/unicode-inspector.html","tools/url-encoder.html","tools/uuid-generator.html","tools/vat-gst-calculator.html","tools/xml-formatter.html","tools/yaml-json-converter.html"];
/* BUILD:PRECACHE:END */
var SHELL = ['./', 'index.html', 'offline.html', 'css/base.css', 'css/tool.css', 'css/article.css', 'js/kernel.js', 'js/shared.js', 'js/vendor/lucide.min.js', 'main.js', 'icon-192.png', 'icon-512.png', 'manifest.json'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return Promise.all(SHELL.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () { }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
// Fetch the full list into the cache, a few at a time, skipping what is
// already there; reply with how many entries the cache holds for the list.
self.addEventListener('message', function (e) {
  if (!e.data || e.data.type !== 'warm') return;
  var src = e.source;
  e.waitUntil(caches.open(VERSION).then(function (c) {
    var queue = PRECACHE.slice(), n = 0;
    function next() {
      var u = queue.shift();
      if (!u) return Promise.resolve();
      var req = new Request(new URL(u, self.registration.scope).href);
      return c.match(req).then(function (hit) {
        if (hit) { n++; return; }
        return fetch(req).then(function (res) { if (res.ok) { n++; return store(c, req, res); } }).catch(function () { });
      }).then(next);
    }
    return Promise.all([next(), next(), next(), next()]).then(function () { if (src) src.postMessage({ type: 'warmed', count: n, total: PRECACHE.length }); });
  }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') >= 0) {
    e.respondWith(fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) { return hit || caches.match('offline.html'); });
    }));
    return;
  }
  if (/\.(css|js|png|jpg|svg|ico|woff2?|json|webmanifest|wasm)$/.test(url.pathname)) {
    e.respondWith(caches.open(VERSION).then(function (c) {
      return c.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) { if (res.ok) store(c, req, res.clone()); return res; })
          .catch(function () { return hit || c.match(req, { ignoreSearch: true }); });
        return hit || net;
      });
    }));
  }
});

// Store a fresh asset and drop older versions of the same file (same path,
// different ?v= hash), so the cache holds one copy of each file.
function store(c, req, res) {
  var path = new URL(req.url).pathname;
  return c.keys().then(function (keys) {
    keys.forEach(function (k) { if (k.url !== req.url && new URL(k.url).pathname === path) c.delete(k); });
    return c.put(req, res);
  });
}

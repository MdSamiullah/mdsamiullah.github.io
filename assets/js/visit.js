/* Cookieless visit counter. Sends one small message per page view to your own Studio Worker.
   No cookies, no localStorage, no fingerprinting. Respects Do Not Track and Global Privacy Control.
   Sent: page path, referring website name, window width, browser language. Country is read by Cloudflare. */
(function () {
  try {
    var tag = document.currentScript;
    var endpoint = tag && tag.getAttribute('data-endpoint');
    if (!endpoint) return;
    var nav = navigator;
    if (nav.doNotTrack === '1' || window.doNotTrack === '1' || nav.msDoNotTrack === '1' || nav.globalPrivacyControl === true) return;
    if (nav.webdriver) return;
    var host = location.hostname;
    var local = location.protocol === 'file:' || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(host);
    if (local && !tag.hasAttribute('data-allow-local')) return;
    var referrer = '';
    try {
      if (document.referrer) {
        var from = new URL(document.referrer).hostname.replace(/^www\./, '');
        if (from && from !== host.replace(/^www\./, '')) referrer = from;
      }
    } catch (e) {}
    var body = JSON.stringify({
      p: location.pathname,
      r: referrer,
      w: Math.round(window.innerWidth || screen.width || 0),
      l: (nav.language || '').slice(0, 12),
      g: tag.getAttribute('data-location') || 'country'
    });
    var send = function () {
      try {
        fetch(endpoint, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: body });
      } catch (e) {}
    };
    if (document.visibilityState === 'prerender') document.addEventListener('visibilitychange', send, { once: true });
    else send();
  } catch (e) {}
})();

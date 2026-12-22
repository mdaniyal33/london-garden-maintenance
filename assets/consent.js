/* Nexora Studios eBook site: cookie consent for the Meta Pixel.
   The Pixel code on each page calls fbq('consent','revoke') before init unless the visitor already accepted,
   so no Pixel data is sent until the visitor clicks "Accept". Choice is stored in localStorage. */
(function () {
  'use strict';
  var KEY = 'nx_ebook_consent_v1';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function grant() {
    save('granted');
    if (window.fbq) window.fbq('consent', 'grant');
  }
  function deny() {
    save('denied');
    if (window.fbq) window.fbq('consent', 'revoke');
    // remove Meta cookies if they were set earlier
    ['_fbp', '_fbc'].forEach(function (n) {
      var host = location.hostname, root = '.' + host.split('.').slice(-2).join('.');
      [host, '.' + host, root].forEach(function (d) { document.cookie = n + '=; Max-Age=0; path=/; domain=' + d; });
      document.cookie = n + '=; Max-Age=0; path=/';
    });
  }

  function banner() {
    if (document.getElementById('nx-consent')) return;
    var wrap = document.createElement('div');
    wrap.id = 'nx-consent';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-live', 'polite');
    wrap.setAttribute('aria-label', 'Cookie consent');
    wrap.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;' +
      'background:#071A33;color:#F7F3E8;border-radius:16px;padding:20px 22px;box-shadow:0 20px 60px rgba(0,0,0,.35);' +
      "font-family:'Inter',system-ui,sans-serif;font-size:14.5px;line-height:1.55";
    wrap.innerHTML =
      '<p style="margin:0 0 14px">We use cookies and the Meta Pixel to measure our ads and improve this site. ' +
      'Nothing is shared with Meta unless you accept. <a href="/privacy.html" style="color:#7FD6D0;text-decoration:underline">Privacy Policy</a></p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button type="button" data-nx="accept" style="flex:1 1 140px;cursor:pointer;border:0;border-radius:999px;padding:12px 18px;' +
      "background:#F26B4F;color:#071A33;font-weight:700;font-size:15px;font-family:inherit\">Accept</button>" +
      '<button type="button" data-nx="decline" style="flex:1 1 140px;cursor:pointer;border:1.5px solid rgba(247,243,232,.5);border-radius:999px;' +
      'padding:12px 18px;background:transparent;color:#F7F3E8;font-weight:700;font-size:15px;font-family:inherit">Decline</button>' +
      '</div>';
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button[data-nx]');
      if (!b) return;
      if (b.getAttribute('data-nx') === 'accept') grant(); else deny();
      wrap.remove();
    });
    document.body.appendChild(wrap);
  }

  // Lets the privacy page reopen the choice.
  window.nxCookieSettings = function () { try { localStorage.removeItem(KEY); } catch (e) {} banner(); };

  function init() { if (!read()) banner(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

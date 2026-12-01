/* Raushco: every "Open account" and "Log in" button opens the "Get the Raushco app"
 * QR popup (QR -> https://onelink.to/5vzxgg, which sends each phone to the
 * right store). Pages that don't already have the popup get it injected with
 * the same look as the homepage's. On a phone, scanning a QR on the same
 * screen is impossible, so there the button goes straight to the link.
 *
 * Capture-phase listener: runs before (and stops) the older per-page
 * handlers that sent "Open account" to app.raushco.com/open-account and
 * "Log in" to the web app.
 */
(function () {
  var APP_LINK = 'https://onelink.to/5vzxgg';
  var QR_SRC = '/assets/images/app-download-qr.png';

  function injectModal() {
    if (document.getElementById('qrModalOverlay')) return;
    var css = document.createElement('style');
    css.textContent =
      '.qr-modal-overlay{position:fixed;inset:0;z-index:9999;background:rgba(10,10,14,.6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .25s cubic-bezier(.2,1,.4,1),visibility .25s;padding:24px}' +
      '.qr-modal-overlay.is-open{opacity:1;visibility:visible}' +
      '.qr-modal{position:relative;background:#fff;border-radius:24px;padding:44px 36px 36px;max-width:340px;width:100%;text-align:center;color:#0c1024;transform:scale(.94);transition:transform .25s cubic-bezier(.2,1,.4,1);box-shadow:0 24px 60px -14px rgba(0,0,0,.28);font-family:inherit}' +
      '.qr-modal-overlay.is-open .qr-modal{transform:none}' +
      '.qr-modal-close{position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:50%;background:#f6f7f9;border:1px solid rgba(0,0,0,.08);color:#0c1024;font-size:18px;line-height:1;cursor:pointer;display:grid;place-items:center;transition:background .2s;padding:0}' +
      '.qr-modal-close:hover{background:#ececef}' +
      '.qr-modal h3{font-size:22px;font-weight:700;letter-spacing:-.01em;margin:0 0 8px;color:#0c1024}' +
      '.qr-modal p{font-size:14px;font-weight:400;color:#6b7280;line-height:1.45;margin:0 0 22px}' +
      '.qr-modal-code{display:inline-block;background:#f6f7f9;border-radius:16px;padding:14px;line-height:0}' +
      '.qr-modal-code img{display:block;width:176px;height:176px}';
    document.head.appendChild(css);
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="qr-modal-overlay" id="qrModalOverlay" aria-hidden="true">' +
      '<div class="qr-modal" role="dialog" aria-modal="true" aria-labelledby="qrModalTitle">' +
      '<button type="button" class="qr-modal-close" id="qrModalClose" aria-label="Close">&times;</button>' +
      '<h3 id="qrModalTitle">Get the Raushco app</h3>' +
      '<p>Scan the QR code with your phone\'s camera to download the app and open your account.</p>' +
      '<div class="qr-modal-code"><img src="' + QR_SRC + '" alt="QR code to download the Raushco app" width="176" height="176"></div>' +
      '</div></div>';
    document.body.appendChild(wrap.firstChild);
    var overlay = document.getElementById('qrModalOverlay');
    document.getElementById('qrModalClose').addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }

  function openModal() {
    injectModal();
    var overlay = document.getElementById('qrModalOverlay');
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var overlay = document.getElementById('qrModalOverlay');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function isPhone() {
    return /Android|iPhone|iPod/i.test(navigator.userAgent) ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 768);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('a, button') : null;
    if (!el) return;
    var t = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (t !== 'open account' && t !== 'log in' && t !== 'login') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (isPhone()) { window.location.href = APP_LINK; return; }
    openModal();
  }, true);
})();

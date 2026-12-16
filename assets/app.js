/* ============ Nyx 域名出租 · 交互 ============ */

(function () {
  'use strict';

  /* 开屏动画：4.2s 后移除（淡入 0.4s + 停留至 2.8s + 淡出 1.2s + 缓冲） */
  var splash = document.getElementById('nyx-splash');
  if (splash) {
    setTimeout(function () {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    }, 4200);
  }

  /* 复制联系方式 */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    toast.classList.remove('hide');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.add('hide');
      setTimeout(function () { toast.hidden = true; }, 300);
    }, 1800);
  }

  var copyBtns = document.querySelectorAll('[data-copy-btn]');
  copyBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy-btn');
      var done = function () { showToast('已复制：' + value); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(done).catch(function () { fallbackCopy(value, done); });
      } else {
        fallbackCopy(value, done);
      }
    });
  });

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (ok) {
      done();
    } else {
      showToast('已显示：' + text + '，长按可复制');
    }
  }
})();

/* ووتر لايف السويس — إعدادات وسلوك الموقع */
window.WL_CONFIG = {
  /* رقم واتساب الشركة — اكتبه بالصيغة الدولية بدون + وبدون مسافات، مثال: 201234567890 */
  whatsapp: "",
  /* لينك صفحة الفيسبوك الكامل */
  facebook: ""
};

(function () {
  var cfg = window.WL_CONFIG || {};

  /* قائمة الموبايل */
  var toggle = document.querySelector('.nav-toggle');
  var panel = document.getElementById('mobile-nav');
  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      var open = panel.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function digits(s) { return String(s || '').replace(/[^0-9]/g, ''); }

  /* أزرار واتساب */
  var num = digits(cfg.whatsapp);
  var waNodes = document.querySelectorAll('[data-wa]');
  for (var i = 0; i < waNodes.length; i++) {
    var el = waNodes[i];
    if (num) {
      var txt = el.getAttribute('data-wa-text') || '';
      el.setAttribute('href', 'https://wa.me/' + num + (txt ? '?text=' + encodeURIComponent(txt) : ''));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
      el.classList.remove('btn-pending');
      el.removeAttribute('aria-disabled');
    } else {
      el.classList.add('btn-pending');
      el.removeAttribute('href');
      el.setAttribute('aria-disabled', 'true');
      el.textContent = 'واتساب — الرقم يُكتب من الإدارة';
    }
  }

  /* لينكات فيسبوك */
  var fbNodes = document.querySelectorAll('[data-fb]');
  for (var j = 0; j < fbNodes.length; j++) {
    var f = fbNodes[j];
    if (cfg.facebook) {
      f.setAttribute('href', cfg.facebook);
      f.setAttribute('target', '_blank');
      f.setAttribute('rel', 'noopener');
      f.removeAttribute('aria-disabled');
    } else {
      f.removeAttribute('href');
      f.setAttribute('aria-disabled', 'true');
    }
  }
})();

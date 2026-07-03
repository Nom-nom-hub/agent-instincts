(function () {
  'use strict';

  // Copy YAML button
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-target');
      var target = document.getElementById(targetId);
      if (!target) return;
      var text = target.innerText || target.textContent;
      navigator.clipboard.writeText(text).then(function () {
        var original = btn.innerText;
        btn.innerText = 'Copied';
        setTimeout(function () {
          btn.innerText = original;
        }, 1500);
      }).catch(function () {
        // Fallback
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        var original = btn.innerText;
        btn.innerText = 'Copied';
        setTimeout(function () {
          btn.innerText = original;
        }, 1500);
      });
    });
  });

  // Active nav link highlighting
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  var sections = [];

  navLinks.forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var section = document.getElementById(id);
    if (section) sections.push({ link: link, section: section });
  });

  function updateActiveLink() {
    var scrollY = window.scrollY + 80;
    var current = null;

    sections.forEach(function (item) {
      if (item.section.offsetTop <= scrollY) current = item.link;
    });

    navLinks.forEach(function (link) {
      link.style.color = '';
    });
    if (current) current.style.color = 'var(--text-primary)';
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
})();

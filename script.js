/* Brillant Algeria — interactions du site (statique, sans serveur) */
(function () {
  'use strict';

  /* Année du pied de page */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Menu mobile */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.textContent = open ? '✕' : '☰';
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.textContent = '☰';
    }
  });

  /* Ombre de l'en-tête au défilement */
  var header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  /* Statut d'ouverture — fuseau d'Alger (UTC+1), dim. à jeu. 08:00–16:00 */
  function updateOpenStatus() {
    var el = document.getElementById('openStatus');
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Algiers', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date());
      var get = function (type) {
        var p = parts.find(function (x) { return x.type === type; });
        return p ? p.value : '';
      };
      var day = get('weekday'); // Sun, Mon, Tue, Wed, Thu, Fri, Sat
      var hour = parseInt(get('hour'), 10);
      var minute = parseInt(get('minute'), 10);
      var openDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
      var isOpen = openDays.indexOf(day) !== -1 && (hour > 8 || (hour === 8 && minute >= 0)) && hour < 16;
      el.textContent = isOpen ? '● Ouvert maintenant (jusqu’à 16:00)' : '● Fermé pour le moment — Dim. à Jeu. 08:00–16:00';
      el.classList.toggle('open', isOpen);
      el.classList.toggle('closed', !isOpen);
    } catch (err) {
      el.textContent = 'Dim. à Jeu. · 08:00 – 16:00';
    }
  }
  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);

  /* Filtres du catalogue */
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#tapisCards .card'));
  var noResult = document.getElementById('noResult');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      var visible = 0;
      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      noResult.hidden = visible !== 0;
    });
  });

  /* Apparition douce au défilement */
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  /* Formulaire de devis → WhatsApp du service commercial (0560 137 621) */
  var form = document.getElementById('quoteForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var name = String(data.get('name') || '').trim();
    var error = document.getElementById('formError');
    if (!name) {
      error.hidden = false;
      form.querySelector('[name="name"]').focus();
      return;
    }
    error.hidden = true;
    var lines = [
      'Bonjour Brillant Algeria,',
      '',
      'Nom : ' + name,
      'Téléphone : ' + (String(data.get('phone') || '').trim() || '—'),
      'Gamme souhaitée : ' + String(data.get('category') || ''),
      '',
      String(data.get('message') || '').trim() || 'Je souhaite recevoir les modèles et les prix.'
    ];
    window.open('https://wa.me/213560137621?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();

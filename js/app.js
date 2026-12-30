(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  };

  /* Footer year */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Open-now status in India Standard Time */
  var openStatusEl = $('#openStatus');
  function updateOpenStatus() {
    if (!openStatusEl) return;
    var parts;
    try {
      parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date()).reduce(function (acc, part) {
        acc[part.type] = part.value;
        return acc;
      }, {});
    } catch (err) { return; }
    var minutes = (parseInt(parts.hour, 10) % 24) * 60 + parseInt(parts.minute, 10);
    var text;
    if (minutes >= 720 && minutes < 930) text = 'Open now · until 3:30 pm';
    else if (minutes >= 1110 && minutes < 1380) text = 'Open now · until 11:00 pm';
    else if (minutes < 720) text = 'Opens today at 12:00 pm';
    else if (minutes >= 930 && minutes < 1110) text = 'Opens today at 6:30 pm';
    else text = 'Closed · opens tomorrow at 12:00 pm';
    openStatusEl.textContent = text;
  }
  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);

  /* Sticky nav state */
  var nav = $('#siteNav');
  function onScroll() {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  var navToggle = $('#navToggle');
  var mobileMenu = $('#mobileMenu');
  function setMobileMenu(open) {
    document.body.classList.toggle('menu-open', open);
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (mobileMenu) mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
  }
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      setMobileMenu(!document.body.classList.contains('menu-open'));
    });
  }
  $$('#mobileMenu a').forEach(function (link) {
    link.addEventListener('click', function () { setMobileMenu(false); });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setMobileMenu(false);
      if (navToggle) navToggle.focus();
    }
  });

  /* Menu tabs */
  var menuData = {
    fav: {
      label: 'Guest favourites', count: '6 plates', tag: 'The Chiara table', title: 'A little of everything, made for sharing.',
      items: [
        { name: 'Crab Chilli &amp; Masala', desc: 'Fresh crab, fiery chilli and a masala that demands steamed rice.', badge: 'Most talked about' },
        { name: 'Fish Masala', desc: 'A Swiggy bestseller — tender fish in a rich, spiced masala.', badge: 'Order-in favourite' },
        { name: 'Tandoori Murg', portion: 'Full', desc: 'A whole tandoor-smoked chicken for the table, with charred edges and juicy centres.', badge: 'Tandoor favourite' },
        { name: 'Special Mandi', desc: 'The house special: a generous, shareable mandi platter built for a crowd.', badge: 'House special' },
        { name: 'Crispy Chilli Babycorn', desc: 'Golden-fried babycorn tossed in a glossy, sweet-hot chilli sauce.', badge: 'Veg favourite' },
        { name: 'Lacha Paratha', desc: 'Flaky, layered and made for mopping up every last drop of Fish Masala.', badge: 'Side-star' }
      ]
    },
    sea: {
      label: 'From the sea', count: '3 plates', tag: 'From the sea', title: 'Crab Chilli & Masala — the dish guests keep writing about.',
      items: [
        { name: 'Crab Chilli &amp; Masala', desc: 'Fresh crab, fiery chilli and a masala that demands steamed rice.', badge: 'Most talked about' },
        { name: 'Fish Masala', desc: 'A Swiggy bestseller — tender fish in a rich, spiced masala.', badge: 'Order-in favourite' },
        { name: 'Tawa Masala Prawn', desc: 'Prawns seared on the tawa, then finished in a punchy, aromatic masala.', badge: 'New favourite' }
      ]
    },
    tandoor: {
      label: 'Tandoor', count: '4 plates', tag: 'From the tandoor', title: 'Straight off the coals, carved for the table.',
      items: [
        { name: 'Tandoori Murg', portion: 'Full', desc: 'A whole tandoor-smoked chicken for the table, with charred edges and juicy centres.', price: '<span class="rupee">₹</span>450' },
        { name: 'Tandoori Murg', portion: 'Half', desc: 'The half bird — charred, smoky and just right for two.', price: '<span class="rupee">₹</span>250' },
        { name: 'Murg Tikka', desc: 'Smoky, juicy chicken tikke with a gentle warmth.', price: '<span class="rupee">₹</span>270' },
        { name: 'Murg Ajwain Tikka', desc: 'A house tweak on the classic, scented with ajwain.', price: '<span class="rupee">₹</span>270' }
      ]
    },
    chinese: {
      label: 'Chinese & starters', count: '2 plates', tag: 'Chinese & starters', title: 'Crispy Chilli Babycorn — the starter that vanishes first.',
      items: [
        { name: 'Crispy Chilli Babycorn', desc: 'Golden-fried babycorn tossed in a glossy, sweet-hot chilli sauce.', badge: 'Veg' },
        { name: 'Mushroom Salt &amp; Paper', desc: 'Crisp mushrooms, cracked pepper and a light, savoury finish.', badge: 'Veg' }
      ]
    },
    rice: {
      label: 'Rice & breads', count: '4 plates', tag: 'Rice & breads', title: 'Special Mandi — a feast made for sharing.',
      items: [
        { name: 'Special Mandi', desc: 'The house special: a generous, shareable mandi platter built for a crowd.', badge: 'House special' },
        { name: 'Mughlai Biryani', desc: 'Fragrant Mughlai-style biryani, layered with spice and best shared.', badge: 'Mughlai classic' },
        { name: 'Steamed Rice', desc: 'Simple, fluffy and the right partner for Crab Chilli & Masala.', badge: 'Veg' },
        { name: 'Lacha Paratha', desc: 'Flaky, layered and made for mopping up every last drop of curry.', badge: 'Flaky favourite' }
      ]
    }
  };
  var menuList = $('#menuList');
  var menuCat = $('#menuCat');
  var menuCount = $('#menuCount');
  var menuPhotoTag = $('#menuPhotoTag');
  var menuPhotoTitle = $('#menuPhotoTitle');
  var tabs = $$('.menu-tab');
  var menuPhotos = $$('.menu-photo img');

  function renderMenu(cat) {
    var data = menuData[cat];
    if (!data || !menuList) return;
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-cat') === cat;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    menuList.innerHTML = data.items.map(function (item, index) {
      var right = item.price
        ? '<span class="mi-leader" aria-hidden="true"></span><span class="mi-price">' + item.price + '</span>'
        : '<span class="mi-badge">' + item.badge + '</span>';
      var portion = item.portion ? '<span class="mi-portion">' + item.portion + '</span>' : '';
      var desc = item.desc ? '<p class="mi-desc">' + item.desc + '</p>' : '';
      return '<li class="menu-item" style="--i:' + index + '"><div class="mi-top"><h3 class="mi-name">' + item.name + portion + '</h3>' + right + '</div>' + desc + '</li>';
    }).join('');
    if (menuCat) menuCat.textContent = data.label;
    if (menuCount) menuCount.textContent = data.count;
    if (menuPhotoTag) menuPhotoTag.textContent = data.tag;
    if (menuPhotoTitle) menuPhotoTitle.textContent = data.title;
    menuPhotos.forEach(function (img) {
      img.classList.toggle('is-active', img.getAttribute('data-cat') === cat);
    });
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { renderMenu(tab.getAttribute('data-cat')); });
    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        next.focus();
        renderMenu(next.getAttribute('data-cat'));
      }
    });
  });

  /* Reservation demo form */
  var form = $('#reserveForm');
  var success = $('#reserveSuccess');
  if (form && success) {
    var keys = ['name', 'phone', 'guests', 'date', 'time', 'seating', 'notes'];
    var fields = {
      name: $('#rName'), phone: $('#rPhone'), guests: $('#rGuests'), date: $('#rDate'),
      time: $('#rTime'), seating: $('#rSeating'), notes: $('#rNotes')
    };
    var errorEls = {
      name: $('#errName'), phone: $('#errPhone'), guests: $('#errGuests'), date: $('#errDate'), time: $('#errTime')
    };
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var now = new Date();
    var todayStr = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
    if (fields.date) fields.date.min = todayStr;

    function setError(key, message) {
      var el = fields[key];
      var err = errorEls[key];
      if (!el || !err) return;
      var wrap = el.closest('.field');
      if (wrap) wrap.classList.toggle('has-error', Boolean(message));
      el.setAttribute('aria-invalid', message ? 'true' : 'false');
      err.textContent = message || '';
    }
    keys.forEach(function (key) {
      var el = fields[key];
      if (!el) return;
      var clear = function () { setError(key, ''); };
      el.addEventListener('input', clear);
      el.addEventListener('change', clear);
    });

    function validate() {
      var firstBad = null;
      var fail = function (key, message) {
        setError(key, message);
        if (!firstBad) firstBad = fields[key];
      };
      var name = fields.name.value.trim();
      var digits = fields.phone.value.replace(/\D/g, '');
      if (name.length < 2) fail('name', 'Please tell us who the table is for.');
      if (digits.length < 10 || digits.length > 13) fail('phone', 'Enter a 10-digit number, or the full number with country code.');
      if (!fields.guests.value) fail('guests', 'Choose how many guests are joining.');
      if (!fields.date.value) fail('date', 'Pick a date for your visit.');
      else if (fields.date.value < todayStr) fail('date', 'Please choose today or a future date.');
      if (!fields.time.value) fail('time', 'Pick a lunch or dinner time.');
      return firstBad;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstBad = validate();
      if (firstBad) { firstBad.focus(); return; }
      var name = fields.name.value.trim();
      var phone = fields.phone.value.trim();
      var guestsRaw = fields.guests.value;
      var notes = fields.notes.value.trim();
      var seating = fields.seating.value;
      var time = fields.time.value;
      var dateValue = fields.date.value;
      var prettyDate = new Intl.DateTimeFormat('en-IN', {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
      }).format(new Date(dateValue + 'T12:00:00'));
      var guestLine = guestsRaw === '12+' ? '12+ guests' : guestsRaw + (guestsRaw === '1' ? ' guest' : ' guests');

      $('#successName').textContent = name.split(/\s+/)[0];
      $('#successSummary').innerHTML =
        '<strong>' + esc(guestLine) + '</strong> · <strong>' + esc(prettyDate) + '</strong> · <strong>' + esc(time) + '</strong><br>' +
        'Seating: ' + esc(seating) + ' · Phone: ' + esc(phone) + (notes ? '<br>Notes: ' + esc(notes) : '');
      window.__reservationCopy = 'Table request for Chiara Delight\nName: ' + name + '\nPhone: ' + phone +
        '\nGuests: ' + guestLine + '\nDate: ' + prettyDate + '\nTime: ' + time + '\nSeating: ' + seating +
        (notes ? '\nNotes: ' + notes : '');
      form.hidden = true;
      success.hidden = false;
      var heading = success.querySelector('.rc-title');
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
    });

    var newBtn = $('#newRequest');
    if (newBtn) {
      newBtn.addEventListener('click', function () {
        form.reset();
        keys.forEach(function (key) { setError(key, ''); });
        success.hidden = true;
        form.hidden = false;
        if (fields.name) fields.name.focus();
      });
    }
    var copyBtn = $('#copyRequest');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = window.__reservationCopy || '';
        var done = function (ok) {
          var old = copyBtn.textContent;
          copyBtn.textContent = ok ? 'Copied ✓' : 'Copy unavailable — select the text above';
          window.setTimeout(function () { copyBtn.textContent = old; }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });
        } else { fallbackCopy(text, done); }
      });
    }
    function fallbackCopy(text, done) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      area.remove();
      done(ok);
    }
  }
})();


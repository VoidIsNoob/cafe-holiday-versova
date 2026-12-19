/* Cafe Holiday Versova
   All behaviour is first-party. No analytics, no third-party requests. */
(function () {
  'use strict';

  var root = document.documentElement;
  var PHONE_DISPLAY = '+91 91520 15212';
  var PHONE_HREF = 'tel:+919152015212';
  var WHATSAPP = 'https://wa.me/919152015212';
  var MAPS_URL =
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x3be7b73c21351ded:0xd7555b1f12b5373b';
  var ADDRESS =
    'Shop 6-7 / 7-11, Meera Apartments, Juhu Versova Link Rd (J.P. Road), opp. Versova Social, Gharkul Society, Seven Bungalows, Andheri West, Mumbai, Maharashtra 400061';

  var ICON = {
    close:
      '<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    search:
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    phone:
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 3.8h-2A2.3 2.3 0 0 0 3.2 6.1c0 8.2 6.5 14.7 14.7 14.7a2.3 2.3 0 0 0 2.3-2.3v-2l-4.3-1.5-1.8 1.8a13.4 13.4 0 0 1-5.5-5.5l1.8-1.8z"/></svg>',
    pin:
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s6.5-6.1 6.5-11a6.5 6.5 0 1 0-13 0C5.5 14.9 12 21 12 21Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    sun:
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6"/></svg>',
    moon:
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.3A8.2 8.2 0 0 1 9.7 4a8.3 8.3 0 1 0 10.3 10.3Z"/></svg>',
    a11y:
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.5" r="1.6"/><path d="M4.5 8.2c2.5.8 5 1.2 7.5 1.2s5-.4 7.5-1.2M12 10v4.2M12 14.2l-3 6M12 14.2l3 6"/></svg>',
    info:
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.8v.4"/></svg>',
    arrow:
      '<svg class="icon icon--arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    copy:
      '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="1.5"/><path d="M15.5 5.5v-1a1 1 0 0 0-1-1h-10a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/></svg>',
  };

  var MENU = [
    { name: 'Wholesome Nachos', price: 450, cat: 'Small plates', anchor: 'small-plates', veg: true },
    { name: 'Mexican Potato Bites', price: 495, cat: 'Small plates', anchor: 'small-plates', veg: true },
    { name: 'Truffle Mushroom Croquette', price: 550, cat: 'Small plates', anchor: 'small-plates', veg: true },
    { name: 'Avocado on Toast', price: 550, cat: 'Small plates', anchor: 'small-plates' },
    { name: 'Hooter Chicken Wings', price: 550, cat: 'Small plates', anchor: 'small-plates' },
    { name: 'Shish Taouk', price: 600, cat: 'Small plates', anchor: 'small-plates' },
    { name: 'Hot Chilli Garlic Prawns', price: 625, cat: 'Small plates', anchor: 'small-plates' },
    { name: 'Paneer Hariyali Tikka', price: 525, cat: 'Small plates', anchor: 'small-plates', veg: true },
    { name: 'Mix Veg Tandoori Platter', price: 1250, cat: 'Small plates', anchor: 'small-plates', veg: true },
    { name: 'Avocado Blue Rice Sushi', price: 650, cat: 'Sushi', anchor: 'sushi', veg: true },
    { name: 'Smoked Salmon Sushi', price: 650, cat: 'Sushi', anchor: 'sushi' },
    { name: 'Spicy Tuna Sushi', price: 625, cat: 'Sushi', anchor: 'sushi' },
    { name: 'Watermelon Feta Salad', price: 575, cat: 'Salads', anchor: 'salads', veg: true },
    { name: 'Avocado Feta Salad', price: 625, cat: 'Salads', anchor: 'salads', veg: true },
    { name: 'Focaccia Sandwich', price: 550, cat: 'Sandwiches', anchor: 'sandwiches' },
    { name: 'Double Cheddar Lamb Cheeseburger', price: 575, cat: 'Sandwiches', anchor: 'sandwiches' },
    { name: 'Exotic Mushrooms & Truffle Oil Pizza', price: 850, cat: 'Pizza', anchor: 'pizza', veg: true },
    { name: 'Pesto Chicken Pizza', price: 825, cat: 'Pizza', anchor: 'pizza' },
    { name: 'Mac n 4 Cheese', price: 625, cat: 'Pasta and risotto', anchor: 'pasta', veg: true },
    { name: 'Spaghetti with Lamb Meatballs', price: 750, cat: 'Pasta and risotto', anchor: 'pasta' },
    { name: 'Truffle Edamame Risotto', price: 650, cat: 'Pasta and risotto', anchor: 'pasta', veg: true },
    { name: 'Grilled Fish with Seafood Bisque', price: 895, cat: 'Mains', anchor: 'mains' },
    { name: 'Tadka Dal Khichdi', price: 600, cat: 'Mains', anchor: 'mains', veg: true },
    { name: 'Butter Chicken', price: 725, cat: 'Mains', anchor: 'mains' },
    { name: 'Molten Chocolate Cake with Ice Cream', price: 695, cat: 'Dessert', anchor: 'dessert' },
    { name: 'Cappuccino', price: 225, cat: 'Coffee and coolers', anchor: 'coffee', veg: true },
    { name: 'Espresso', price: 150, cat: 'Coffee and coolers', anchor: 'coffee', veg: true },
    { name: 'Fresh Watermelon & Basil Cooler', price: 275, cat: 'Coffee and coolers', anchor: 'coffee', veg: true },
    { name: 'Caipiroska', price: 500, cat: 'Bar, 25+', anchor: 'bar' },
    { name: 'Moscow Mule', price: 500, cat: 'Bar, 25+', anchor: 'bar' },
    { name: 'Old Fashioned', price: 550, cat: 'Bar, 25+', anchor: 'bar' },
    { name: 'Cafe Penicillin', price: 700, cat: 'Bar, 25+', anchor: 'bar' },
    { name: 'Kick on the Brain', price: 800, cat: 'Bar, 25+', anchor: 'bar' },
    { name: 'Sula Zinfandel Rose', price: 500, cat: 'Bar, 25+', anchor: 'bar' },
  ];

  var rupee = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  var SEARCH_INDEX = [
    {
      kind: 'Page',
      title: 'Full menu and prices',
      meta: 'Every verified dish, dessert and drink',
      href: '/menu',
      keywords: 'food eat card price list vegetarian',
    },
    {
      kind: 'Page',
      title: 'Bar and cocktails, 25+',
      meta: 'Age-gated drinks list',
      href: '/menu#bar',
      keywords: 'alcohol cocktail wine rose spirits drink',
    },
    {
      kind: 'Page',
      title: 'Reserve a table',
      meta: 'Send a request for today or a later date',
      href: '/#reserve',
      keywords: 'booking reservation table guests',
    },
    {
      kind: 'Place',
      title: 'Address, hours and phone',
      meta: 'Seven Bungalows, Andheri West',
      href: '/#visit',
      keywords: 'location directions contact call seven bungalows juhu versova link road',
    },
    {
      kind: 'Page',
      title: 'Frequently asked questions',
      meta: 'Hours, bar policy, service charge, vegetarian dishes',
      href: '/#faq',
      keywords: 'help policy tax service charge',
    },
    {
      kind: 'Page',
      title: 'Privacy note',
      meta: 'What this site stores, and what it does not',
      href: '/privacy',
      keywords: 'privacy data localStorage policy',
    },
    {
      kind: 'Page',
      title: 'Cookie note',
      meta: 'Local storage, consent and no trackers',
      href: '/cookies',
      keywords: 'cookies consent tracking storage',
    },
    {
      kind: 'Page',
      title: 'Terms of use',
      meta: 'Prices, service charge, age policies',
      href: '/terms',
      keywords: 'terms conditions legal prices',
    },
  ].concat(
    MENU.map(function (dish) {
      return {
        kind: dish.cat === 'Bar, 25+' ? 'Bar' : 'Dish',
        title: dish.name,
        meta: dish.cat + ' · ' + rupee.format(dish.price),
        href: '/menu#' + dish.anchor,
        keywords: dish.cat + ' ' + (dish.veg ? 'vegetarian veg' : ''),
      };
    })
  );

  var $ = function (selector, scope) {
    return (scope || document).querySelector(selector);
  };
  var $$ = function (selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  };

  var store = {
    get: function (key) {
      try {
        return window.localStorage.getItem(key);
      } catch (error) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (error) {
        /* Storage is optional. */
      }
    },
    remove: function (key) {
      try {
        window.localStorage.removeItem(key);
      } catch (error) {
        /* Storage is optional. */
      }
    },
  };

  var session = {
    get: function (key) {
      try {
        return window.sessionStorage.getItem(key);
      } catch (error) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        window.sessionStorage.setItem(key, value);
      } catch (error) {
        /* Storage is optional. */
      }
    },
    remove: function (key) {
      try {
        window.sessionStorage.removeItem(key);
      } catch (error) {
        /* Storage is optional. */
      }
    },
  };

  function announce(message) {
    var toast = $('[data-toast]');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(announce.timer);
    announce.timer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function focusables(container) {
    return $$(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      container
    ).filter(function (element) {
      return element.offsetWidth > 0 || element.offsetHeight > 0;
    });
  }

  function trapFocus(event, container) {
    if (event.key !== 'Tab') return;
    var items = focusables(container);
    if (!items.length) {
      event.preventDefault();
      container.focus();
      return;
    }
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function lockScroll(locked) {
    document.body.classList.toggle('is-locked', locked);
  }

  var overlays = { search: null, menu: null, a11y: null, modal: null, lastFocus: null };
  var searchRender = null;

  function prepareOverlays() {
    if (!document.body.hasAttribute('data-overlays-ready')) {
      document.body.insertAdjacentHTML(
        'beforeend',
        [
          '<div class="toast" data-toast role="status" aria-live="polite"></div>',
          '<dialog class="drawer" id="searchDrawer" aria-labelledby="searchTitle">',
          '<div class="drawer-head"><h2 class="drawer-title" id="searchTitle">Search the house</h2>',
          '<button class="icon-btn drawer-close" type="button" data-close-search aria-label="Close search">' +
            ICON.close +
            '</button></div>',
          '<div class="drawer-body"><div class="search-field">' +
            ICON.search +
            '<label class="visually-hidden" for="siteSearch">Search the menu, hours, address and pages</label>',
          '<input id="siteSearch" type="search" placeholder="Dish, hours, address" autocomplete="off" spellcheck="false">',
          '</div><p class="search-help">This searches the site only. Nothing is sent anywhere.</p>',
          '<p class="search-count" data-search-count aria-live="polite"></p>',
          '<ul class="search-results" data-search-results></ul>',
          '<p class="search-empty" data-search-empty hidden></p>',
          '</div></dialog>',
          '<dialog class="drawer menu-drawer" id="menuDrawer" aria-labelledby="menuTitle">',
          '<div class="drawer-head"><h2 class="drawer-title" id="menuTitle">Cafe Holiday</h2>',
          '<button class="icon-btn drawer-close" type="button" data-close-menu aria-label="Close menu">' +
            ICON.close +
            '</button></div>',
          '<div class="drawer-body">',
          '<nav class="mobile-nav" aria-label="Site">',
          '<a href="/">Home <span>Start here</span></a>',
          '<a href="/menu">Menu <span>Kitchen and bar</span></a>',
          '<a href="/#visit">Visit <span>Address and hours</span></a>',
          '<a href="/#reserve">Reserve <span>Request a table</span></a>',
          '<a href="/#faq">Questions <span>FAQ</span></a>',
          '</nav>',
          '<div class="mobile-actions">',
          '<a class="btn btn-primary" href="' +
            PHONE_HREF +
            '">' +
            ICON.phone +
            'Call</a>',
          '<a class="btn btn-ghost" href="' +
            MAPS_URL +
            '" target="_blank" rel="noopener noreferrer">' +
            ICON.pin +
            'Maps</a>',
          '</div>',
          '<div class="mobile-toggles">',
          '<button class="toggle-row" type="button" data-theme-toggle aria-pressed="false" data-toggle-label></button>',
          '<button class="toggle-row" type="button" data-a11y-toggle aria-pressed="false" data-toggle-label></button>',
          '</div>',
          '<div class="drawer-contact"><strong>Cafe Holiday Versova</strong><br>' +
            ADDRESS +
            '<br><a href="' +
            PHONE_HREF +
            '">' +
            PHONE_DISPLAY +
            '</a><br>Daily, 12:00 PM to 12:00 AM</div>',
          '</div></dialog>',
          '<dialog class="drawer a11y-drawer" id="a11yPanel" aria-labelledby="a11yTitle">',
          '<div class="drawer-head"><h2 class="drawer-title" id="a11yTitle">Accessibility and comfort</h2>',
          '<button class="icon-btn drawer-close" type="button" data-close-a11y aria-label="Close accessibility settings">' +
            ICON.close +
            '</button></div>',
          '<div class="drawer-body a11y-panel-body">',
          '<p>Comfort mode raises contrast, makes the text larger and stops motion. It stays on for this device until you switch it off.</p>',
          '<p>The site uses no motion for visitors who ask their system for reduced motion. The theme switch is at the top of the page, next to search.</p>',
          '<div class="mobile-toggles"><button class="toggle-row" type="button" data-a11y-toggle aria-pressed="false" data-toggle-label></button></div>',
          '<p class="a11y-panel-note">For a table today, call <a href="' + PHONE_HREF + '">' + PHONE_DISPLAY + '</a>.</p>',
          '</div></dialog>',
          '<div class="modal-scrim" data-terms-modal hidden inert>',
          '<div class="modal paper" role="dialog" aria-modal="true" aria-labelledby="termsTitle" aria-describedby="termsDesc" tabindex="-1" data-terms-dialog>',
          '<div class="modal-head"><h2 id="termsTitle">Terms &amp; Conditions</h2>',
          '<button class="icon-btn modal-close" type="button" data-close-terms aria-label="Close terms and conditions">' +
            ICON.close +
            '</button></div>',
          '<div class="modal-body" id="termsDesc">',
          '<p>This is the public site for Cafe Holiday Versova, open daily from noon to midnight at Seven Bungalows, Andheri West.</p>',
          '<p>Menu prices are in INR and subject to applicable taxes and a 10% service charge. Alcohol service is 25+ with valid ID. Nothing here takes payment.</p>',
          '<p>A reservation form sends a request only. The house confirms on the number you give. For a table today, call <a href="tel:+919152015212">+91&nbsp;91520&nbsp;15212</a>.</p>',
          '<p>The full <a href="/terms">terms of use</a> and the <a href="/privacy">privacy note</a> explain the rest. Please confirm both points to continue.</p>',
          '<label class="check"><input type="checkbox" data-terms-age> <span>I am 16 years or older.</span></label>',
          '<label class="check"><input type="checkbox" data-terms-accept> <span>I accept the <a href="/terms">terms of use</a> and have read the <a href="/privacy">privacy note</a>.</span></label>',
          '<p class="field-error" data-terms-error role="alert"></p>',
          '<p class="modal-note">No boxes are pre-ticked. Your choice is saved on this device only.</p>',
          '</div>',
          '<div class="modal-actions"><button class="btn btn-primary" type="button" data-accept-terms>Accept &amp; Continue</button>',
          '<button class="btn btn-ghost" type="button" data-close-terms>Not now</button></div>',
          '</div></div>',
          '<section class="consent" id="consentBanner" aria-labelledby="consentTitle" hidden>',
          '<div class="consent-card paper">',
          '<div class="consent-copy"><h2 id="consentTitle">A short note on privacy</h2>',
          '<p>No third-party cookies, fonts or trackers run here. Choose what this browser may keep. <a href="/cookies">Read the cookie note</a>.</p>',
          '<fieldset class="consent-scopes">',
          '<legend>Optional. Both boxes are off by default.</legend>',
          '<label class="check"><input type="checkbox" data-consent-flag="analytics"> <span><strong>Analytics.</strong> Keep the anonymous campaign tag of the link you followed. First party only, no profile.</span></label>',
          '<label class="check"><input type="checkbox" data-consent-flag="marketing"> <span><strong>Updates.</strong> Allow a WhatsApp or SMS reply about offers. Opt out any time; TRAI DND rules apply.</span></label>',
          '</fieldset>',
          '<p class="consent-note">Essential storage keeps the theme, the comfort setting and this choice. It is always on.</p></div>',
          '<div class="consent-actions">',
          '<button class="btn btn-sm btn-solid" type="button" data-consent="all">Accept all</button>',
          '<button class="btn btn-sm btn-solid" type="button" data-consent="essential">Reject non-essential</button>',
          '<button class="btn btn-sm btn-ghost" type="button" data-consent="custom">Save choices</button>',
          '</div></div></section>',
        ].join('')
      );
      document.body.setAttribute('data-overlays-ready', '');
    }

    overlays.search = $('#searchDrawer');
    overlays.menu = $('#menuDrawer');
    overlays.a11y = $('#a11yPanel');
    overlays.modal = $('[data-terms-modal]');
    overlays.toast = $('[data-toast]');
  }

  /* Theme and accessibility ------------------------------------------------ */

  function syncToggles() {
    /* No attribute means daylight; it is the house default. */
    var light = root.getAttribute('data-theme') !== 'dark';
    var a11y = root.getAttribute('data-a11y') === 'on';

    $$('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', light ? 'true' : 'false');
      button.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      var label = button.querySelector('[data-toggle-label]');
      if (label) label.textContent = light ? 'Use night theme' : 'Use daylight theme';
    });

    $$('[data-a11y-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', a11y ? 'true' : 'false');
      button.setAttribute('aria-label', a11y
        ? 'Turn off high contrast, larger text and reduced motion'
        : 'Turn on high contrast, larger text and reduced motion');
      var label = button.querySelector('[data-toggle-label]');
      if (label) label.textContent = a11y ? 'Comfort is on' : 'Comfort is off';
    });

    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#eadcc8' : '#1a120e');
  }

  function initToggles() {
    if (!store.get('ch-theme')) store.set('ch-theme', 'dark');
    $$('[data-theme-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        store.set('ch-theme', next);
        syncToggles();
        announce(next === 'light' ? 'Daylight theme on.' : 'After-dark theme on.');
      });
    });

    $$('[data-a11y-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        var on = root.getAttribute('data-a11y') !== 'on';
        if (on) {
          root.setAttribute('data-a11y', 'on');
          root.setAttribute('data-reduced-motion', 'true');
        } else {
          root.removeAttribute('data-a11y');
          root.removeAttribute('data-reduced-motion');
        }
        store.set('ch-a11y', on ? 'on' : 'off');
        syncToggles();
        announce(on ? 'High contrast, larger text and reduced motion on.' : 'Comfort settings off.');
      });
    });

    syncToggles();
  }

  /* Drawers ---------------------------------------------------------------- */

  function anyDrawerOpen() {
    return !!document.querySelector('dialog.drawer[open]');
  }

  function drawerList() {
    return [overlays.search, overlays.menu, overlays.a11y];
  }

  function openDrawer(drawer, trigger) {
    if (!drawer) return;
    drawerList().forEach(function (other) {
      if (other && other !== drawer && other.open) closeDrawer(other, false);
    });
    overlays.lastFocus = trigger || document.activeElement;
    if (typeof drawer.showModal === 'function') {
      if (!drawer.open) drawer.showModal();
    } else {
      drawer.setAttribute('open', '');
    }
    // Paint the closed transform first, then slide in.
    window.requestAnimationFrame(function () {
      drawer.classList.add('is-open');
    });
    if (drawer === overlays.search) {
      $$('[data-open-search]').forEach(function (button) {
        button.setAttribute('aria-expanded', 'true');
      });
    }
    if (drawer === overlays.menu) {
      $$('[data-open-menu]').forEach(function (button) {
        button.setAttribute('aria-expanded', 'true');
      });
    }
    if (drawer === overlays.a11y) {
      $$('[data-open-a11y]').forEach(function (button) {
        button.setAttribute('aria-expanded', 'true');
      });
    }
    lockScroll(true);
    window.setTimeout(function () {
      var target = drawer === overlays.search ? $('#siteSearch') : $('.drawer-close', drawer);
      if (target) target.focus();
    }, 80);
    drawer.scrollTop = 0;
  }

  function closeDrawer(drawer, restoreFocus) {
    if (!drawer || !drawer.open) return;
    drawer.classList.remove('is-open');
    $$('[data-open-search]').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
    });
    $$('[data-open-menu]').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
    });
    $$('[data-open-a11y]').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
    });
    var othersOpen = drawerList().some(function (other) {
      return other && other !== drawer && other.open;
    });
    if (!othersOpen && !overlays.modal.classList.contains('is-open')) {
      lockScroll(false);
    }
    window.setTimeout(function () {
      if (!drawer.classList.contains('is-open') && drawer.open) drawer.close();
    }, 400);
    if (restoreFocus !== false && overlays.lastFocus && document.contains(overlays.lastFocus)) {
      overlays.lastFocus.focus();
    }
  }

  /* Search ----------------------------------------------------------------- */

  function initialsTitle(item) {
    return item.title + ' ' + item.meta + ' ' + (item.keywords || '');
  }

  function initSearch() {
    var input = $('#siteSearch');
    var results = $('[data-search-results]');
    var count = $('[data-search-count]');
    var empty = $('[data-search-empty]');
    if (!input || !results) return;

    function render(query) {
      var term = query.trim().toLowerCase();
      var matches = SEARCH_INDEX.map(function (item) {
        var haystack = initialsTitle(item).toLowerCase();
        var title = item.title.toLowerCase();
        var score = title === term ? 3 : title.indexOf(term) === 0 ? 2 : haystack.indexOf(term) !== -1 ? 1 : 0;
        return { item: item, score: score };
      })
        .filter(function (entry) {
          if (entry.item.kind === 'Bar' && session.get('ch-age') !== 'ok') return false;
          return term === '' ? entry.item.kind !== 'Dish' && entry.item.kind !== 'Bar' : entry.score > 0;
        })
        .sort(function (a, b) {
          return b.score - a.score;
        })
        .slice(0, term === '' ? 7 : 14)
        .map(function (entry) {
          return entry.item;
        });

      results.textContent = '';
      matches.forEach(function (item) {
        var li = document.createElement('li');
        var link = document.createElement('a');
        link.className = 'search-result';
        link.href = item.href;
        var kind = document.createElement('span');
        kind.className = 'kind';
        kind.textContent = item.kind;
        var title = document.createElement('span');
        title.className = 'title';
        title.textContent = item.title;
        var meta = document.createElement('span');
        meta.className = 'meta';
        meta.textContent = item.meta;
        link.appendChild(kind);
        link.appendChild(title);
        link.appendChild(meta);
        link.addEventListener('click', function () {
          closeDrawer(overlays.search, false);
        });
        li.appendChild(link);
        results.appendChild(li);
      });

      if (term === '') {
        count.textContent = 'Start here';
        empty.hidden = true;
      } else {
        count.textContent = matches.length
          ? matches.length + (matches.length === 1 ? ' result' : ' results')
          : 'No results';
        empty.hidden = matches.length > 0;
        empty.textContent =
          'Nothing matched "' + query.trim() + '". Try a dish, "hours" or "address", or call ' + PHONE_DISPLAY + '.';
      }
    }

    input.addEventListener('input', function () {
      render(input.value);
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        var first = results.querySelector('a');
        if (first) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    results.addEventListener('keydown', function (event) {
      var links = $$('a', results);
      var index = links.indexOf(document.activeElement);
      if (event.key === 'ArrowDown' && index > -1) {
        event.preventDefault();
        (links[index + 1] || links[0]).focus();
      }
      if (event.key === 'ArrowUp' && index > -1) {
        event.preventDefault();
        if (index === 0) input.focus();
        else links[index - 1].focus();
      }
    });

    searchRender = render;
    render('');
  }

  /* Age gate --------------------------------------------------------------- */

  function initAgeGate() {
    $$('[data-age-gate]').forEach(function (gate) {
      var content = $('[data-age-content]');
      var declined = $('[data-age-declined]');
      var yes = $('[data-age-yes]', gate);
      var no = $('[data-age-no]', gate);

      function reveal(announceIt) {
        gate.hidden = true;
        if (content) content.hidden = false;
        if (declined) declined.hidden = true;
        if (announceIt) {
          var heading = content ? content.querySelector('h3, h2') : null;
          if (heading) {
            heading.setAttribute('tabindex', '-1');
            heading.focus();
          }
          announce('Bar list shown. Valid ID is required at the table.');
        }
      }

      if (session.get('ch-age') === 'ok' && content) reveal(false);

      if (yes) {
        yes.addEventListener('click', function () {
          session.set('ch-age', 'ok');
          reveal(true);
        });
      }
      if (no) {
        no.addEventListener('click', function () {
          session.remove('ch-age');
          if (declined) declined.hidden = false;
        });
      }
    });
  }

  /* Hero specimen tabs ----------------------------------------------------- */

  function initSpecimen() {
    $$('[data-specimen]').forEach(function (panelRoot) {
      var tabs = $$('[data-specimen-tab]', panelRoot);
      if (!tabs.length) return;
      var panels = $$('[data-specimen-panel]', panelRoot);

      function activate(key) {
        tabs.forEach(function (tab) {
          var on = tab.getAttribute('data-specimen-tab') === key;
          tab.setAttribute('aria-selected', on ? 'true' : 'false');
          tab.tabIndex = on ? 0 : -1;
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.getAttribute('data-specimen-panel') !== key;
        });
      }

      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
          activate(tab.getAttribute('data-specimen-tab'));
        });
        tab.addEventListener('mouseenter', function () {
          activate(tab.getAttribute('data-specimen-tab'));
        });
        tab.addEventListener('keydown', function (event) {
          var next = null;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            next = tabs[(index + 1) % tabs.length];
          } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            next = tabs[(index - 1 + tabs.length) % tabs.length];
          } else if (event.key === 'Home') {
            next = tabs[0];
          } else if (event.key === 'End') {
            next = tabs[tabs.length - 1];
          }
          if (!next) return;
          event.preventDefault();
          activate(next.getAttribute('data-specimen-tab'));
          next.focus();
        });
      });
    });
  }

  /* Menu filters ----------------------------------------------------------- */

  function initMenuFilters() {
    $$('[data-menu-filter]').forEach(function (bar) {
      var scope = bar.closest('[data-menu-scope]');
      if (!scope) return;
      var buttons = $$('[data-filter]', bar);
      var status = $('[data-filter-status]', bar);
      var empty = $('[data-filter-empty]', scope);
      var dishes = $$('.dish', scope);
      var groups = $$('[data-menu-group], .menu-section', scope);
      var copy = {
        all: 'Showing all dishes.',
        veg: 'Showing vegetarian dishes.',
        'non-veg': 'Showing non-vegetarian dishes.',
        jain: 'No dishes are tagged Jain on the published card. Ask the team on call.',
        keto: 'No dishes are tagged keto on the published card. Ask the team on call.',
        chef: "Chef's picks are not published on this card. Ask the team on call.",
      };

      function apply(filter) {
        buttons.forEach(function (button) {
          var on = button.getAttribute('data-filter') === filter;
          button.setAttribute('aria-pressed', on ? 'true' : 'false');
        });

        var shown = 0;
        dishes.forEach(function (dish) {
          var isVeg = !!$('.veg', dish);
          var visible =
            filter === 'all' || (filter === 'veg' && isVeg) || (filter === 'non-veg' && !isVeg);
          dish.hidden = !visible;
          if (visible) shown += 1;
        });

        groups.forEach(function (group) {
          group.hidden = !$$('.dish', group).some(function (dish) {
            return !dish.hidden;
          });
        });

        if (status) status.textContent = copy[filter] || copy.all;
        if (empty) {
          empty.hidden = shown !== 0;
          if (shown === 0) empty.textContent = copy[filter] || copy.all;
        }
      }

      buttons.forEach(function (button) {
        button.addEventListener('click', function () {
          apply(button.getAttribute('data-filter'));
        });
      });
    });
  }

  /* Hours ------------------------------------------------------------------ */

  function initHours() {
    var status = $('[data-open-status]');
    var text = $('[data-open-text]');
    if (!status && !$('[data-day]')) return;

    var weekdays = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

    function update() {
      var parts;
      try {
        parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          weekday: 'short',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).formatToParts(new Date());
      } catch (error) {
        return;
      }
      var values = {};
      parts.forEach(function (part) {
        values[part.type] = part.value;
      });
      var hour = parseInt(values.hour, 10) % 24;
      var today = weekdays.indexOf(values.weekday.toLowerCase());
      var open = hour >= 12;

      $$('[data-day]').forEach(function (row) {
        row.setAttribute('data-today', row.getAttribute('data-day') === weekdays[today] ? 'true' : 'false');
      });
      $$('[data-today-label]').forEach(function (node) {
        node.textContent = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          weekday: 'long',
        }).format(new Date());
      });

      if (status) status.setAttribute('data-open', open ? 'true' : 'false');
      if (text) {
        text.textContent = open ? 'Open daily' : 'Closed now';
      }
    }

    update();
    window.setInterval(update, 60000);
  }

  /* Copy ------------------------------------------------------------------- */

  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.className = 'visually-hidden';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (error) {
        reject(error);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  function initCopy() {
    $$('[data-copy-address]').forEach(function (button) {
      button.addEventListener('click', function () {
        copyText(ADDRESS)
          .then(function () {
            var label = button.querySelector('[data-copy-label]');
            var original = label ? label.textContent : '';
            if (label) label.textContent = 'Address copied';
            announce('Address copied to the clipboard.');
            window.setTimeout(function () {
              if (label) label.textContent = original;
            }, 2200);
          })
          .catch(function () {
            announce('Could not copy. The address is ' + ADDRESS);
          });
      });
    });

    $$('[data-copy-phone]').forEach(function (button) {
      button.addEventListener('click', function () {
        copyText('+919152015212')
          .then(function () {
            var label = button.querySelector('[data-copy-label]');
            var original = label ? label.textContent : '';
            if (label) label.textContent = 'Number copied';
            announce('Phone number copied to the clipboard.');
            window.setTimeout(function () {
              if (label) label.textContent = original;
            }, 2200);
          })
          .catch(function () {
            announce('Could not copy. Call ' + PHONE_DISPLAY + '.');
          });
      });
    });
  }

  /* Consent and terms ------------------------------------------------------ */

  var CONSENT_VERSION = '2026-12';

  function readConsent() {
    var raw = store.get('ch-consent');
    if (!raw) return null;
    try {
      var saved = JSON.parse(raw);
      if (!saved || !saved.choice) return null;
      return saved;
    } catch (error) {
      return null;
    }
  }

  function consentAllows(category) {
    var saved = readConsent();
    if (!saved) return false;
    if (Object.prototype.toString.call(saved.categories) === '[object Array]') {
      return saved.categories.indexOf(category) !== -1;
    }
    return saved.choice === 'accepted' && category !== 'essential';
  }

  function consentId() {
    var id = store.get('ch-consent-id');
    if (id) return id;
    id = window.crypto && window.crypto.randomUUID
      ? window.crypto.randomUUID()
      : 'cid-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    store.set('ch-consent-id', id);
    return id;
  }

  function writeConsent(categories) {
    var list = ['essential'].concat(categories.filter(function (item) {
      return item === 'analytics' || item === 'marketing';
    }));
    var payload = {
      choice: list.length > 1 ? 'custom' : 'essential',
      categories: list,
      at: new Date().toISOString(),
      v: CONSENT_VERSION
    };
    store.set('ch-consent', JSON.stringify(payload));
    
    var consentController = new AbortController();
    window.setTimeout(function () { consentController.abort(); }, 8000);
    fetch('/api/privacy/consent', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        consent_id: consentId(),
        categories: list.join(','),
        policy_version: CONSENT_VERSION
      }),
      signal: consentController.signal,
    }).catch(function () {});

    if (list.indexOf('analytics') === -1) {
      store.remove('ch-utm');
    } else {
      flushUtm();
    }
  }

  var consentWired = false;

  function showConsent() {
    var banner = $('#consentBanner');
    if (!banner) return;
    banner.hidden = false;
    if (consentWired) return;
    consentWired = true;
    var flags = $$('[data-consent-flag]', banner);

    $$('[data-consent]', banner).forEach(function (button) {
      button.addEventListener('click', function () {
        var choice = button.getAttribute('data-consent');
        var list;

        if (choice === 'all') {
          list = ['analytics', 'marketing'];
          flags.forEach(function (box) { box.checked = true; });
        } else if (choice === 'essential') {
          list = [];
          flags.forEach(function (box) { box.checked = false; });
        } else {
          list = flags
            .filter(function (box) { return box.checked; })
            .map(function (box) { return box.getAttribute('data-consent-flag'); });
        }

        writeConsent(list);
        banner.hidden = true;
        announce(
          list.length
            ? 'Choices saved: essential and ' + list.join(', ') + '.'
            : 'Essential storage only. Thank you.'
        );
      });
    });
  }

  function setTermsOpen(open, restoreFocus) {
    var modal = overlays.modal;
    var dialog = $('[data-terms-dialog]');
    if (!modal || !dialog) return;

    if (open) {
      overlays.lastFocus = document.activeElement;
      modal.hidden = false;
      modal.inert = false;
      lockScroll(true);
      window.requestAnimationFrame(function () {
        modal.classList.add('is-open');
        dialog.focus();
      });
      modal.setAttribute('aria-hidden', 'false');
      return;
    }

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modal.inert = true;
    lockScroll(anyDrawerOpen());
    window.setTimeout(function () {
      if (!modal.classList.contains('is-open')) modal.hidden = true;
    }, 260);
    if (restoreFocus !== false && overlays.lastFocus && document.contains(overlays.lastFocus)) {
      overlays.lastFocus.focus();
    }
    if (!readConsent()) {
      window.setTimeout(showConsent, 380);
    }
  }

  function initTerms() {
    var modal = overlays.modal;
    if (!modal) return;
    var dialog = $('[data-terms-dialog]');
    var ageBox = $('[data-terms-age]');
    var acceptBox = $('[data-terms-accept]');
    var error = $('[data-terms-error]');

    $$('[data-close-terms]', modal).forEach(function (button) {
      button.addEventListener('click', function () {
        setTermsOpen(false);
      });
    });

    var acceptButton = $('[data-accept-terms]', modal);
    if (acceptButton) {
      acceptButton.addEventListener('click', function () {
        if (!ageBox.checked || !acceptBox.checked) {
          error.textContent = 'Please confirm both points before continuing.';
          if (!ageBox.checked) ageBox.focus();
          else acceptBox.focus();
          return;
        }
        error.textContent = '';
        store.set(
          'ch-terms-v1',
          JSON.stringify({ accepted: true, at: new Date().toISOString(), v: '2026-12' })
        );
        setTermsOpen(false, false);
        announce('Terms accepted for this device.');
      });
    }

    modal.addEventListener('mousedown', function (event) {
      if (event.target === modal) setTermsOpen(false);
    });

    $$('[data-open-terms]').forEach(function (button) {
      button.addEventListener('click', function () {
        setTermsOpen(true);
      });
    });

    if (!store.get('ch-terms-v1')) {
      window.setTimeout(function () {
        setTermsOpen(true);
      }, 260);
    } else if (!readConsent()) {
      window.setTimeout(showConsent, 600);
    }

    $$('[data-reset-consent]').forEach(function (button) {
      button.addEventListener('click', function () {
        store.remove('ch-consent');
        store.remove('ch-utm');
        session.remove('ch-utm');
        announce('Privacy choice cleared. Reloading the note.');
        window.setTimeout(function () {
          window.location.reload();
        }, 650);
      });
    });
  }

  /* UTM capture ------------------------------------------------------------ */

  var pendingUtm = null;

  function captureUtm() {
    var params = new URLSearchParams(window.location.search);
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    var found = {};
    keys.forEach(function (key) {
      var value = params.get(key);
      if (value) found[key.replace('utm_', '')] = value.slice(0, 60);
    });
    if (!Object.keys(found).length) return;
    found.landing = window.location.pathname.slice(0, 80);
    pendingUtm = JSON.stringify(found);
    // Nothing is written to the browser until the guest answers the notice.
    if (readConsent()) flushUtm();
  }

  function flushUtm() {
    if (!pendingUtm) return;
    if (consentAllows('analytics')) store.set('ch-utm', pendingUtm);
  }

  function currentUtm() {
    var raw = pendingUtm || store.get('ch-utm');
    if (!raw) return {};
    try {
      return JSON.parse(raw);
    } catch (error) {
      return {};
    }
  }

  /* Reservation form ------------------------------------------------------- */

  var PHONE_INVALID = 'Enter a 10-digit Indian mobile number.';

  function initForm() {
    var form = $('[data-reservation-form]');
    if (!form) return;

    var success = $('[data-form-success]');
    var failure = $('[data-form-error]');
    var formWrap = $('[data-form-wrap]');
    var submit = $('[data-submit]', form);
    var note = $('[data-form-note]');
    var phone = $('#res-phone');
    var date = $('#res-date');
    var consent = $('#res-consent');
    var age = $('#res-age');
    var submitting = false;
    var defaults = {};

    var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
    var limit = new Date(today + 'T00:00:00Z');
    limit.setUTCDate(limit.getUTCDate() + 120);
    if (date) {
      date.min = today;
      date.max = limit.toISOString().slice(0, 10);
    }
    $$('input, select, textarea', form).forEach(function (field) {
      defaults[field.id] = field.type === 'checkbox' ? field.checked : field.value;
    });

    function fieldOf(input) {
      return input.closest('.field');
    }

    function setError(input, message) {
      var field = fieldOf(input);
      if (!field) return;
      var holder = field.querySelector('.field-error');
      if (message) {
        field.setAttribute('data-invalid', 'true');
        input.setAttribute('aria-invalid', 'true');
        if (holder) holder.textContent = message;
      } else {
        field.removeAttribute('data-invalid');
        input.removeAttribute('aria-invalid');
        if (holder) holder.textContent = '';
      }
    }

    function normalisePhone(value) {
      var digits = value.replace(/\D/g, '');
      if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
      if (digits.length === 11 && digits.charAt(0) === '0') digits = digits.slice(1);
      return digits;
    }

    function validate() {
      var errors = [];
      var name = $('#res-name');
      var time = $('#res-time');
      var guests = $('#res-guests');

      if (name.value.trim().length < 2) {
        setError(name, 'Please enter the name for the table.');
        errors.push(name);
      } else setError(name, '');

      var digits = normalisePhone(phone.value);
      if (digits.length === 0) {
        setError(phone, 'Please enter a mobile number.');
        errors.push(phone);
      } else if (!/^[6-9]\d{9}$/.test(digits)) {
        setError(phone, PHONE_INVALID);
        errors.push(phone);
      } else setError(phone, '');

      if (!date.value) {
        setError(date, 'Choose a date.');
        errors.push(date);
      } else if (date.value < today) {
        setError(date, 'Choose today or a later date.');
        errors.push(date);
      } else if (date.value > limit.toISOString().slice(0, 10)) {
        setError(date, 'Requests are open for the next 120 days.');
        errors.push(date);
      } else setError(date, '');

      if (!/^(1[2-9]|2[0-3]):(00|30)$/.test(time.value)) {
        setError(time, 'Choose a time between noon and 11:30 PM.');
        errors.push(time);
      } else setError(time, '');

      var party = parseInt(guests.value, 10);
      if (!party || party < 1 || party > 12) {
        setError(guests, 'Choose between 1 and 12 guests.');
        errors.push(guests);
      } else setError(guests, '');

      if (!consent.checked) {
        var consentWrap = consent.closest('.field') || consent.closest('label');
        var consentError = consentWrap ? consentWrap.querySelector('.field-error') : null;
        if (consentError) consentError.textContent = 'Please accept the terms to send a request.';
        consent.setAttribute('aria-invalid', 'true');
        errors.push(consent);
      } else {
        var clearWrap = consent.closest('.field') || consent.closest('label');
        var clearError = clearWrap ? clearWrap.querySelector('.field-error') : null;
        if (clearError) clearError.textContent = '';
        consent.removeAttribute('aria-invalid');
      }

      if (age && !age.checked) {
        var ageWrap = age.closest('.field') || age.closest('label');
        var ageError = ageWrap ? ageWrap.querySelector('.field-error') : null;
        if (ageError) ageError.textContent = 'Confirm you are 16 or older.';
        age.setAttribute('aria-invalid', 'true');
        errors.push(age);
      } else if (age) {
        var ageClearWrap = age.closest('.field') || age.closest('label');
        var ageClearError = ageClearWrap ? ageClearWrap.querySelector('.field-error') : null;
        if (ageClearError) ageClearError.textContent = '';
        age.removeAttribute('aria-invalid');
      }

      return { ok: errors.length === 0, errors: errors };
    }

    function formatDate(value) {
      if (!value) return '';
      var parsed = new Date(value + 'T12:00:00+05:30');
      if (Number.isNaN(parsed.getTime())) return value;
      return new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(parsed);
    }

    function formatTime(value) {
      var bits = value.split(':');
      var hour = parseInt(bits[0], 10);
      var suffix = hour >= 12 ? 'PM' : 'AM';
      var shown = hour % 12 || 12;
      return shown + ':' + bits[1] + ' ' + suffix;
    }

    function whatsappLink() {
      var message = [
        'Hello Cafe Holiday Versova, I would like to request a table.',
        'Name: ' + $('#res-name').value.trim(),
        'Phone: ' + normalisePhone(phone.value),
        'Date: ' + formatDate(date.value),
        'Time: ' + formatTime($('#res-time').value || '12:00'),
        'Guests: ' + $('#res-guests').value,
        $('#res-note').value.trim() ? 'Note: ' + $('#res-note').value.trim() : '',
        '',
        'Sent from cafe-holiday-versova.pages.dev',
      ]
        .filter(Boolean)
        .join('\n');
      return WHATSAPP + '?text=' + encodeURIComponent(message);
    }

    function showError(message, items) {
      if (failure) {
        failure.hidden = false;
        var heading = failure.querySelector('h3');
        var copy = $('[data-error-copy]', failure);
        var list = $('[data-error-list]', failure);
        if (copy) copy.textContent = message;
        if (list) {
          list.textContent = '';
          (items || []).forEach(function (item) {
            var li = document.createElement('li');
            li.textContent = item;
            list.appendChild(li);
          });
          list.hidden = !(items && items.length);
        }
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus();
        }
      }
      var wa = $('[data-wa-fallback]', failure || document);
      if (wa) wa.href = whatsappLink();
    }

    function showSuccess(reference) {
      if (success) {
        success.hidden = false;
        var refNode = $('[data-success-ref]', success);
        if (refNode) refNode.textContent = reference ? 'Reference ' + reference : 'Reference pending';
        var wa = $('[data-wa-fallback]', success);
        if (wa) wa.href = whatsappLink();
        var heading = success.querySelector('h3');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus();
        }
      }
      if (formWrap) formWrap.hidden = true;
      if (failure) failure.hidden = true;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (submitting) return;

      if (failure) failure.hidden = true;
      var result = validate();
      if (!result.ok) {
        setError(phone, normalisePhone(phone.value) && !/^[6-9]\d{9}$/.test(normalisePhone(phone.value)) ? PHONE_INVALID : '');
        if (result.errors.length) {
          result.errors[0].focus();
          announce('Please check the highlighted fields.');
        }
        return;
      }

      var payload = {
        name: $('#res-name').value.trim(),
        phone: normalisePhone(phone.value),
        date: date.value,
        time: $('#res-time').value,
        guests: $('#res-guests').value,
        note: $('#res-note').value.trim(),
        consent: consent.checked,
        age_confirm: age ? age.checked : false,
        company: $('#res-company') ? $('#res-company').value : '',
        source_path: window.location.pathname,
        utm: currentUtm(),
      };

      submitting = true;
      if (submit) {
        submit.disabled = true;
        submit.setAttribute('aria-busy', 'true');
        submit.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Sending request</span>';
      }
      if (note) note.textContent = 'Sending your request to the house.';

      var controller = new AbortController();
      var timeout = window.setTimeout(function () {
        controller.abort();
      }, 8000);

      var idempotencyKey = window.crypto && window.crypto.randomUUID
        ? window.crypto.randomUUID()
        : 'idk-' + Math.random().toString(36).slice(2) + Date.now().toString(36);

      fetch('/api/reservations', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'Idempotency-Key': idempotencyKey },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
        .then(function (response) {
          return response
            .json()
            .catch(function () {
              return {};
            })
            .then(function (data) {
              return { status: response.status, data: data };
            });
        })
        .then(function (outcome) {
          if (outcome.status === 201 && outcome.data.ok) {
            showSuccess(outcome.data.reference);
            announce('Reservation request received.');
            return;
          }
          if (outcome.status === 422 && outcome.data.errors) {
            var labels = {
              name: 'Check the name.',
              phone: PHONE_INVALID,
              date: 'Check the date.',
              time: 'Check the time.',
              guests: 'Check the party size.',
              consent: 'Accept the terms to continue.',
              age: 'Confirm you are 16 or older.',
            };
            Object.keys(outcome.data.errors).forEach(function (key) {
              var input = $('#res-' + key);
              if (input && labels[key]) setError(input, labels[key]);
            });
            showError('Some details need another look. Fix the fields and send again.');
            return;
          }
          if (outcome.status === 429) {
            showError('This number has sent a few requests already. Call or message us instead.');
            return;
          }
          if (outcome.status === 503) {
            showError('The request desk is offline right now. Call or message us and we will take the details directly.');
            return;
          }
          showError('The request did not go through. Call or message us and we will take the details directly.');
        })
        .catch(function (error) {
          showError(
            error && error.name === 'AbortError'
              ? 'That took too long. Call or message us and we will take the details directly.'
              : 'We could not reach the request desk. Call or message us and we will take the details directly.'
          );
        })
        .finally(function () {
          submitting = false;
          window.clearTimeout(timeout);
          if (note) note.textContent = '';
          if (submit) {
            submit.disabled = false;
            submit.removeAttribute('aria-busy');
            submit.innerHTML = 'Send request' + ICON.arrow;
          }
        });
    });

    $$('input, select, textarea', form).forEach(function (field) {
      field.addEventListener('blur', function () {
        if (field.type === 'checkbox') return;
        if (field.closest('.field') && field.closest('.field').getAttribute('data-invalid') === 'true') {
          validate();
        }
      });
    });

    var reset = $('[data-reset-form]');
    if (reset) {
      reset.addEventListener('click', function () {
        form.reset();
        Object.keys(defaults).forEach(function (id) {
          var input = document.getElementById(id);
          if (!input) return;
          if (input.type === 'checkbox') input.checked = false;
          else input.value = defaults[id] || '';
        });
        if (success) success.hidden = true;
        if (formWrap) formWrap.hidden = false;
        var name = $('#res-name');
        if (name) name.focus();
      });
    }
  }

  /* Data rights ----------------------------------------------------------- */

  function initDataRights() {
    var btnExport = $('#btn-export');
    var btnDelete = $('#btn-delete');
    var status = $('#rights-status');
    var refInput = $('#rights-ref');
    var phoneInput = $('#rights-phone');

    if (!btnExport || !btnDelete || !status) return;

    function setStatus(message, tone) {
      status.textContent = message;
      if (tone) status.setAttribute('data-tone', tone);
      else status.removeAttribute('data-tone');
    }

    function clearBrowserCopy() {
      try {
        [window.localStorage, window.sessionStorage].forEach(function (bag) {
          Object.keys(bag).forEach(function (key) {
            if (key.indexOf('ch-') === 0) bag.removeItem(key);
          });
        });
      } catch (error) {
        /* Storage can be blocked; the server record is already gone. */
      }
    }

    function handleAction(action) {
      var reference = refInput.value.trim().toUpperCase();
      var phone = phoneInput.value.replace(/\D/g, '');
      if (phone.length === 12 && phone.indexOf('91') === 0) phone = phone.slice(2);
      if (phone.length === 11 && phone.charAt(0) === '0') phone = phone.slice(1);

      if (!/^CH-[A-Z0-9]{5}$/.test(reference) || phone.length !== 10 || !/^[6-9]/.test(phone)) {
        setStatus('Enter the reference (CH-XXXXX) and the 10-digit mobile number.', 'error');
        return;
      }

      status.textContent = 'Processing request...';
      status.style.color = 'currentColor';

      var drController = new AbortController();
      var drTimeout = window.setTimeout(function () { drController.abort(); }, 8000);

      var btn = action === 'export' ? btnExport : btnDelete;
      var otherBtn = action === 'export' ? btnDelete : btnExport;
      var originalText = btn.textContent;
      btn.disabled = true;
      otherBtn.disabled = true;
      btn.textContent = 'Processing...';

      fetch('/api/privacy/' + action, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ booking_code: reference, phone: phone }),
        signal: drController.signal,
      })
      .then(function(res) {
        if (res.status === 404) throw new Error('No record matches those details.');
        if (res.status === 429) throw new Error('Too many tries. Wait an hour or call the house.');
        if (!res.ok) throw new Error('Request failed. Try again or call the house.');
        return action === 'export' ? res.blob() : res.json();
      })
      .then(function(data) {
        if (action === 'export') {
          var url = URL.createObjectURL(data);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'cafe-holiday-data-' + reference + '.json';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          setStatus('Download started. The file holds the records kept for this reference.', 'ok');
          return;
        }
        clearBrowserCopy();
        refInput.value = '';
        phoneInput.value = '';
        setStatus('Deleted. The record is gone from our database and from this browser.', 'ok');
      })
      .catch(function(err) {
        if (err && err.name === 'AbortError') {
          setStatus('That took too long. Try again or call the house.', 'error');
        } else {
          setStatus(err.message, 'error');
        }
      })
      .finally(function() {
        window.clearTimeout(drTimeout);
        btn.disabled = false;
        otherBtn.disabled = false;
        btn.textContent = originalText;
      });
    }

    btnExport.addEventListener('click', function() { handleAction('export'); });
    btnDelete.addEventListener('click', function() { handleAction('delete'); });
  }

  /* Scroll reveal and hero drift ------------------------------------------- */

  var REVEAL_SELECTORS = [
    '.section-head',
    '.section-index',
    '.specimen-display',
    '.specimen-preview',
    '.specimen-foot',
    '.menu-aside',
    '.menu-section-head',
    '.menu-cat-title',
    '.dish',
    '.menu-ledger-foot',
    '.bar-head',
    '.bar-head > div',
    '.page-hero .shell',
    '.hours-table tr',
    '.visit-block',
    '.reserve-intro',
    '.faq details',
  ];

  var revealTargets = [];

  function motionOn() {
    if (root.getAttribute('data-a11y') === 'on') return false;
    if (root.getAttribute('data-reduced-motion') === 'true') return false;
    return !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function settleReveals() {
    revealTargets.forEach(function (node) {
      node.classList.add('is-revealed');
      node.style.removeProperty('--reveal-delay');
    });
    root.classList.remove('reveal-ready');
    var specimen = $('.specimen');
    if (specimen) specimen.style.removeProperty('--ledger-drift');
  }

  function initScrollEffects() {
    var specimen = $('.specimen');
    var hero = specimen && specimen.closest ? specimen.closest('.hero') : null;
    var observer = null;

    if ('IntersectionObserver' in window) {
      var counts = [];

      function nextIndex(parent) {
        for (var i = 0; i < counts.length; i += 1) {
          if (counts[i].parent === parent) {
            counts[i].count += 1;
            return counts[i].count;
          }
        }
        counts.push({ parent: parent, count: 1 });
        return 1;
      }

      REVEAL_SELECTORS.forEach(function (selector) {
        $$(selector).forEach(function (node) {
          if (node.hasAttribute('data-reveal')) return;
          node.setAttribute('data-reveal', '');
          var index = nextIndex(node.parentNode);
          node.style.setProperty('--reveal-delay', 'calc(var(--stagger) * ' + ((index - 1) % 6) + ')');
          revealTargets.push(node);
        });
      });

      if (motionOn() && revealTargets.length) {
        root.classList.add('reveal-ready');
        observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              entry.target.classList.add('is-revealed');
              if (observer) observer.unobserve(entry.target);
            });
          },
          { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
        );
        revealTargets.forEach(function (node) {
          observer.observe(node);
        });
      } else {
        settleReveals();
      }
    }

    if (hero && specimen) {
      var ticking = false;
      var paint = function () {
        ticking = false;
        if (!motionOn()) {
          specimen.style.removeProperty('--ledger-drift');
          return;
        }
        var rect = hero.getBoundingClientRect();
        var drift = Math.min(14, Math.max(0, -rect.top * 0.045));
        specimen.style.setProperty('--ledger-drift', drift.toFixed(2) + 'px');
      };
      var schedule = function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(paint);
      };
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });
      paint();
    }

    var settleIfStill = function () {
      if (motionOn()) return;
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      settleReveals();
    };

    if (window.matchMedia) {
      var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', settleIfStill);
      else if (motionQuery.addListener) motionQuery.addListener(settleIfStill);
    }

    if ('MutationObserver' in window) {
      new MutationObserver(settleIfStill).observe(root, {
        attributes: true,
        attributeFilter: ['data-a11y', 'data-reduced-motion'],
      });
    }
  }

  /* Hero centerpiece ------------------------------------------------------ */

  function initHeroCenterpiece() {
    var heroTrack = $('[data-hero-track]');
    if (!heroTrack) return;
    var handEl = document.getElementById('clock-hand-group');
    var typeLines = $$('[data-type-line]', heroTrack);
    var readout = $('[data-hero-readout]');
    var numeral = $('[data-medallion-numeral]');
    var titleEl = $('[data-medallion-title]');
    var nameEl = $('[data-medallion-name]');
    var priceEl = $('[data-medallion-price]');
    var segs = $$('[data-seg]', heroTrack);
    var photo = $('.hero-dish-photo', heroTrack);
    /* A phone address bar grows and shrinks the viewport while the page
       scrolls. Keep a stable height unless the layout really changed, so the
       dial never jumps mid-scroll. */
    var viewportH = window.innerHeight;
    var compactQuery = window.matchMedia
      ? window.matchMedia('(max-width: 768px) and (orientation: portrait)')
      : null;

    function syncViewportH() {
      if (Math.abs(window.innerHeight - viewportH) > 80) viewportH = window.innerHeight;
      return viewportH;
    }
    if (photo && photo.getAttribute('src')) {
      photo.addEventListener('load', function () { photo.hidden = false; });
    }

    var stops = [
      { mark: '12', time: '12:00 PM', title: 'NOON SMALL PLATES', dish: 'Truffle Mushroom Croquette', price: '\u20B9550' },
      { mark: '03', time: '03:00 PM', title: 'AFTERNOON SUSHI & COFFEE', dish: 'Avocado Blue Rice Sushi', price: '\u20B9650' },
      { mark: '06', time: '06:00 PM', title: 'SUNSET TERRACE TAPAS', dish: 'Hot Chilli Garlic Prawns', price: '\u20B9625' },
      { mark: '09', time: '09:00 PM', title: 'WOOD-FIRED DINNER', dish: 'Exotic Mushrooms & Truffle Oil Pizza', price: '\u20B9850' },
      { mark: '00', time: '12:00 AM', title: 'MIDNIGHT TERRACE BAR', dish: 'Cafe Penicillin', price: '\u20B9700' }
    ];

    function reduced() {
      return root.getAttribute('data-reduced-motion') === 'true';
    }

    /* Phone portrait uses a static stack: the title sits above the dial and
       the tabs stay inside the screen. No scroll track is needed there. */
    function staticMode() {
      return reduced() || !!(compactQuery && compactQuery.matches);
    }

    function setHand(angle) {
      if (handEl) handEl.setAttribute('transform', 'rotate(' + angle.toFixed(2) + ' 200 200)');
    }

    function setActive(i) {
      i = Math.max(0, Math.min(4, i));
      segs.forEach(function (seg, idx) {
        seg.setAttribute('aria-selected', idx === i ? 'true' : 'false');
      });
      var stop = stops[i];
      if (readout) readout.textContent = stop.time + ' \u2022 ' + stop.title + ' \u2022 ' + stop.dish + ' \u2022 ' + stop.price;
      if (numeral) numeral.textContent = stop.mark;
      if (titleEl) titleEl.textContent = stop.title;
      if (nameEl) nameEl.textContent = stop.dish;
      if (priceEl) priceEl.textContent = stop.price;
    }

    function applyStatic() {
      heroTrack.classList.add('is-static');
      setHand(0);
      typeLines.forEach(function (line) { line.style.transform = 'translate3d(0,0,0)'; });
      setActive(0);
    }

    function paint() {
      if (staticMode()) {
        if (!heroTrack.classList.contains('is-static')) applyStatic();
        return;
      }
      heroTrack.classList.remove('is-static');
      var rect = heroTrack.getBoundingClientRect();
      var maxScroll = Math.max(1, rect.height - syncViewportH());
      var progress = Math.min(1, Math.max(0, -rect.top / maxScroll));
      var angle = progress * 360;
      setHand(angle);
      typeLines.forEach(function (line, idx) {
        var dir = (idx % 2 === 0) ? 1 : -1;
        line.style.transform = 'translate3d(' + (dir * 28 * progress).toFixed(2) + 'px, 0, 0)';
      });
      var zone = Math.min(4, Math.floor(progress / 0.2));
      if (progress >= 1) zone = 4;
      setActive(zone);
    }

    var ticking = false;
    function onHeroScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        paint();
      });
    }

    window.addEventListener('scroll', onHeroScroll, { passive: true });
    window.addEventListener('resize', onHeroScroll, { passive: true });
    window.addEventListener('touchmove', onHeroScroll, { passive: true });
    if (compactQuery) {
      if (compactQuery.addEventListener) compactQuery.addEventListener('change', onHeroScroll);
      else if (compactQuery.addListener) compactQuery.addListener(onHeroScroll);
    }

    segs.forEach(function (seg) {
      seg.addEventListener('click', function () {
        var i = parseInt(seg.getAttribute('data-seg'), 10);
        if (isNaN(i)) return;
        if (staticMode()) {
          setHand(i * 90);
          setActive(i);
          return;
        }
        var targetProgress = (i + 0.5) / 5;
        var rect = heroTrack.getBoundingClientRect();
        var maxScroll = Math.max(1, rect.height - syncViewportH());
        var top = (window.scrollY || window.pageYOffset || 0) + rect.top;
        window.scrollTo({ top: top + targetProgress * maxScroll, behavior: 'smooth' });
      });
    });

    if (staticMode()) applyStatic();
    else paint();
  }

  /* Global chrome ---------------------------------------------------------- */

  /* Square difference cursor, desktop pointer only ------------------------ */

  function initCursor() {
    if (!window.matchMedia) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (root.getAttribute('data-a11y') === 'on') return;
    if (root.getAttribute('data-reduced-motion') === 'true') return;

    var cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<span></span>';
    document.body.appendChild(cursor);
    root.classList.add('has-custom-cursor');

    var x = -100;
    var y = -100;
    var ticking = false;

    function paint() {
      ticking = false;
      cursor.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    }

    document.addEventListener(
      'mousemove',
      function (event) {
        x = event.clientX;
        y = event.clientY;
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(paint);
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseover', function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      cursor.classList.toggle('is-field', !!target.closest('input, select, textarea'));
      cursor.classList.toggle(
        'is-link',
        !!target.closest('a, button, summary, [role="button"], label')
      );
    });

    document.addEventListener('mouseleave', function () {
      cursor.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
      cursor.style.opacity = '1';
    });
  }

  function initBackToTop() {
    var button = $('.back-to-top');
    if (!button) return;
    var ticking = false;
    function paint() {
      ticking = false;
      if (window.scrollY > 300) button.classList.add('is-visible');
      else button.classList.remove('is-visible');
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(paint); }
    }, { passive: true });
    button.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    paint();
  }

  function initProgress() {
    var bar = $('#progressBar');
    var header = $('#siteHeader');
    if (!bar) return;
    var ticking = false;
    var lastY = window.scrollY;

    function paint() {
      ticking = false;
      var y = window.scrollY;
      var height = document.documentElement.scrollHeight - window.innerHeight;
      var progress = height > 0 ? Math.min(1, Math.max(0, y / height)) : 0;
      bar.style.width = (progress * 100).toFixed(2) + '%';
      if (header) {
        header.classList.toggle('is-scrolled', y > 8);
        var locked = document.body.classList.contains('is-locked');
        if (locked) {
          header.classList.remove('is-hidden');
        } else if (y > 120 && y > lastY + 4) {
          header.classList.add('is-hidden');
        } else if (y < lastY - 4 || y < 120) {
          header.classList.remove('is-hidden');
        }
      }
      lastY = y;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(paint);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', paint, { passive: true });
    paint();
  }

  function initOverlayControls() {
    $$('[data-open-search]').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', function () {
        if (searchRender) searchRender($('#siteSearch') ? $('#siteSearch').value : '');
        openDrawer(overlays.search, button);
      });
    });

    $$('[data-open-menu]').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', function () {
        openDrawer(overlays.menu, button);
      });
    });

    $$('[data-close-search]').forEach(function (button) {
      button.addEventListener('click', function () {
        closeDrawer(overlays.search);
      });
    });

    $$('[data-close-menu]').forEach(function (button) {
      button.addEventListener('click', function () {
        closeDrawer(overlays.menu);
      });
    });

    $$('[data-open-a11y]').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', function () {
        openDrawer(overlays.a11y, button);
      });
    });

    $$('[data-close-a11y]').forEach(function (button) {
      button.addEventListener('click', function () {
        closeDrawer(overlays.a11y);
      });
    });

    drawerList().forEach(function (dialog) {
      if (!dialog) return;
      dialog.addEventListener('cancel', function (event) {
        event.preventDefault();
        closeDrawer(dialog);
      });
      dialog.addEventListener('click', function (event) {
        if (event.target === dialog) closeDrawer(dialog);
      });
    });

    $$('.drawer [href^="/"], .drawer [href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        closeDrawer(overlays.search, false);
        closeDrawer(overlays.menu, false);
        closeDrawer(overlays.a11y, false);
      });
    });

    document.addEventListener('keydown', function (event) {
      var modalOpen = overlays.modal && overlays.modal.classList.contains('is-open');
      if (event.key === 'Escape' && modalOpen) {
        setTermsOpen(false);
        return;
      }
      if (event.key === 'Tab' && modalOpen) trapFocus(event, $('[data-terms-dialog]'));
    });
  }

  function finishLoading() {
    root.classList.add('is-loaded');
    window.setTimeout(function () {
      var veil = $('.veil');
      if (veil && veil.parentNode) veil.parentNode.removeChild(veil);
    }, 900);
  }

  function init() {
    prepareOverlays();
    initToggles();
    initOverlayControls();
    initSearch();
    initSpecimen();
    initMenuFilters();
    initAgeGate();
    initHours();
    initCopy();
    initTerms();
    initForm();
    initProgress();
    initScrollEffects();
    initHeroCenterpiece();
    initCursor();
    initBackToTop();
    initDataRights();
    captureUtm();

    window.addEventListener('load', finishLoading);
    window.setTimeout(finishLoading, 1600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

/* توب ليزر — تطبيق الموبايل */
(function () {
  'use strict';

  var BRAND = { name: 'توب ليزر' };
  var WA = [
    { id: 'eg', label: 'مصر', num: '201000573491' },
    { id: 'sa', label: 'السعودية', num: '966540369884' },
    { id: 'ae', label: 'الإمارات', num: '971547740120' }
  ];
  var EMAIL = 'info@toplaser-eg.com';
  var SITE = 'https://toplaser-eg.com';

  var VIDEOS = [
    { id: 'PBGsLqnoZfw', title: 'ماكينة البلازما لقطع المعادن', note: 'توب ليزر — فيديو الماكينة', poster: 'assets/img/m/p011_1.webp' },
    { id: 'Tix3sb4OZWI', title: 'ماكينة الفايبر حفر (المحمولة)', note: 'توب ليزر — فيديو الماكينة', poster: 'assets/img/m/p019_1.webp' },
    { id: 'AyIWBTyriBY', title: 'ماكينة البلازما لقطع المعادن (المحمولة)', note: 'توب ليزر — فيديو الماكينة', poster: 'assets/img/m/p009_1.webp' },
    { id: 'ZPuFY9jt4A0', title: 'ماكينة طابعة بنرات رول Eco', note: 'توب ليزر — فيديو الماكينة', poster: 'assets/img/m/p022_1.webp' },
    { id: 'T_EuwSQFvm4', title: 'ماكينة الفايبر حفر (يوفي)', note: 'توب ليزر — فيديو الماكينة', poster: 'assets/img/m/p017_1.webp' }
  ];

  var BRANCHES = [
    { flag: '🇪🇬', country: 'مصر', items: [
      { t: 'المقر الرئيسي — القاهرة', d: '2 شارع صدر الدين، ميدان الخلفاوي، شبرا', tel: '+20222046505' },
      { t: 'منفذ قطع الغيار', d: '20 شارع الجلاء — شبرا مصر، القاهرة', tel: null }
    ], wa: '201000573491' },
    { flag: '🇦🇪', country: 'الإمارات', items: [
      { t: 'فرع عجمان', d: 'الجرف الصناعية 1 — خلف السوق الصيني', tel: null },
      { t: 'فرع دبي', d: 'شارع الشيخ زايد — القرهود', tel: null }
    ], wa: '971547740120' },
    { flag: '🇸🇦', country: 'السعودية', items: [
      { t: 'فرع جدة', d: 'شارع الستين مع شارع فلسطين — الشرفية', tel: null },
      { t: 'فرع الدمام', d: 'شارع 18 مع شارع المستشفى — القزاز', tel: null },
      { t: 'فرع الرياض', d: 'الصالحية — مجمع الوسط التجاري، بلوك رقم 5', tel: null }
    ], wa: '966540369884' }
  ];

  var FEATURES = [
    { t: 'ضمان لمدة سنة', d: 'ضمان كامل لمدة سنة يضمن جودة واعتمادية ماكينات CNC، وراحة بال وإنتاجية موثوقة.', i: 'shield' },
    { t: 'فريق صيانة متكامل', d: 'فريق صيانة ماهر يضمن تشغيلًا سلسًا وأقصى وقت تشغيل بدعم استباقي وفعّال.', i: 'tool' },
    { t: 'قطع غيار', d: 'معالجة سريعة ودقيقة لطلبات قطع الغيار، بحيث تُلبّى احتياجات ماكينتك بدون تأخير.', i: 'cog' },
    { t: 'استلام فوري', d: 'استلام الطلبات بسرعة ودقة، بحيث تُلبّى احتياجاتك على الفور وبدون تأخير.', i: 'bolt' }
  ];

  var ICONS = {
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4.5a4 4 0 105.2 5.2l-2.9-.6-.6-2.9-1.7-1.7z"/><path d="M13 8L4 17v3h3l9-9"/></svg>',
    cog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 00.3 1.8l.1.1a2 2 0 01-2.8 2.8l-.1-.1a1.6 1.6 0 00-1.8-.3 1.6 1.6 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.6 1.6 0 00-1-1.5 1.6 1.6 0 00-1.8.3l-.1.1a2 2 0 01-2.8-2.8l.1-.1a1.6 1.6 0 00.3-1.8 1.6 1.6 0 00-1.5-1H3a2 2 0 010-4h.1a1.6 1.6 0 001.5-1 1.6 1.6 0 00-.3-1.8l-.1-.1a2 2 0 012.8-2.8l.1.1a1.6 1.6 0 001.8.3H9a1.6 1.6 0 001-1.5V3a2 2 0 014 0v.1a1.6 1.6 0 001 1.5 1.6 1.6 0 001.8-.3l.1-.1a2 2 0 012.8 2.8l-.1.1a1.6 1.6 0 00-.3 1.8V9a1.6 1.6 0 001.5 1H21a2 2 0 010 4h-.1a1.6 1.6 0 00-1.5 1z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10H13l0-8z"/></svg>',
    machine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="12" rx="2.5"/><path d="M7 7V5.5A1.5 1.5 0 018.5 4h7A1.5 1.5 0 0117 5.5V7M8 13h8"/></svg>',
    part: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l3 2.2 3.6-.3.9 3.5 2.5 2.6-2.5 2.6-.9 3.5-3.6-.3L12 21l-3-2.2-3.6.3-.9-3.5L2 13l2.5-2.6.9-3.5 3.6.3L12 3z"/><circle cx="12" cy="12" r="3"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4.5a4 4 0 105.2 5.2l-2.9-.6-.6-2.9-1.7-1.7z"/><path d="M13 8L4 17v3h3l9-9"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5A2.5 2.5 0 016.5 4h2L10 8l-2 1.5a11 11 0 006.5 6.5L16 14l4 1.5v2A2.5 2.5 0 0117.5 20C10 20 4 14 4 6.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.55 3.75 1.5 5.3L2 22l4.98-1.64a9.9 9.9 0 004.94 1.32h.01c5.44 0 9.84-4.4 9.84-9.84C21.77 6.4 17.48 2 12.04 2zm5.7 13.9c-.24.68-1.4 1.3-1.93 1.35-.5.05-.98.24-3.3-.7-2.78-1.13-4.52-3.98-4.66-4.17-.14-.2-1.1-1.5-1.1-2.86 0-1.36.7-2.03.96-2.3.25-.28.55-.35.74-.35.19 0 .38 0 .55.01.18.01.42-.07.65.5.24.58.81 1.98.88 2.12.07.14.12.31.02.5-.1.2-.15.32-.3.49-.14.17-.3.38-.43.51-.14.14-.29.29-.12.57.17.28.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.32 1.44.28.14.44.12.6-.07.17-.2.7-.81.88-1.09.19-.28.37-.23.62-.14.25.09 1.6.76 1.87.9.28.14.46.21.53.33.07.11.07.66-.17 1.34z"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>'
  };

  var DATA = null, BYID = {};
  var state = { cat: 'all', q: '', q2: '', specs: {}, history: [] };
  var els = {
    view: document.getElementById('view'),
    bar: document.getElementById('appbar'),
    back: document.getElementById('backBtn'),
    splash: document.getElementById('splash'),
    sheet: document.getElementById('sheet'),
    sheetBody: document.getElementById('sheetBody'),
    toast: document.getElementById('toast'),
    install: document.getElementById('installBtn')
  };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { els.toast.hidden = true; }, 2400);
  }
  function openUrl(url) {
    var w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
  }
  function specSummary(item) {
    var sel = state.specs[item.id] || {};
    var out = [];
    item.groups.forEach(function (g) {
      if (sel[g.label]) out.push({ k: g.label, v: sel[g.label] });
    });
    return out;
  }

  /* ---------- data ---------- */
  function load() {
    return fetch('data/catalogue.json', { cache: 'force-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        DATA = d;
        d.items.forEach(function (it) { BYID[it.id] = it; });
        return d;
      });
  }

  /* ---------- router ---------- */
  function parseHash() {
    var h = location.hash.replace(/^#/, '') || '/';
    var qi = h.indexOf('?');
    var qs = '';
    if (qi > -1) { qs = h.slice(qi + 1); h = h.slice(0, qi); }
    var parts = h.split('/').filter(Boolean);
    parts.qs = new URLSearchParams(qs);
    return parts;
  }

  function setTab(name) {
    document.querySelectorAll('.tabbar a').forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('data-tab') === name);
    });
  }

  function route() {
    closeSheet();
    var p = parseHash();
    var screen = p[0] || '';
    document.body.classList.remove('has-cta');
    els.back.hidden = true;
    window.scrollTo(0, 0);
    els.bar.classList.remove('scrolled');

    if (!screen) { setTab('home'); renderHome(); }
    else if (screen === 'machines') {
      setTab('machines');
      var c = p.qs && p.qs.get('cat');
      state.cat = (c && DATA.cats.some(function (x) { return x.id === c; })) ? c : (state.cat || 'all');
      renderList('machine');
    }
    else if (screen === 'parts') { setTab('parts'); renderList('spare'); }
    else if (screen === 'videos') { setTab('videos'); renderVideos(); }
    else if (screen === 'contact') { setTab('contact'); renderContact(); }
    else if (screen === 'p' && p[1]) { setTab(''); els.back.hidden = false; renderProduct(p[1]); }
    else { setTab('home'); renderHome(); }
  }

  /* ---------- home ---------- */
  function renderHome() {
    var machines = DATA.items.filter(function (i) { return i.section === 'machine'; });
    var cats = DATA.cats.filter(function (c) { return c.id !== 'all'; });
    var counts = {};
    machines.forEach(function (m) { counts[m.cat] = (counts[m.cat] || 0) + 1; });

    var html = '<div class="screen">';
    html += '<section class="hero">'
      + '<img src="assets/img/home_fiber-cut-1500.webp" alt="ماكينة ليزر فايبر" fetchpriority="high">'
      + '<div class="shade"></div>'
      + '<div class="txt">'
      + '<span class="eyebrow">' + ICONS.bolt + ' ماكينات CNC والليزر</span>'
      + '<h1>توب ليزر في مصر والخليج</h1>'
      + '<p>تقنيات CNC تدعم التطوير، تزيد الكفاءة، وتفتح الطريق أمام ابتكارات غير محدودة.</p>'
      + '<div class="cta"><a class="btn btn-primary" href="#/machines">تصفح الماكينات</a>'
      + '<a class="btn btn-ghost" href="#/contact">تواصل معنا</a></div>'
      + '</div></section>';

    html += '<div class="tiles">'
      + tile('#/machines', ICONS.machine, 'الماكينات')
      + tile('#/parts', ICONS.part, 'قطع غيار')
      + tile('https://toplaser-eg.com/%D8%A7%D9%84%D8%B5%D9%8A%D8%A7%D9%86%D8%A9', ICONS.wrench, 'صيانة', true)
      + tile('#/contact', ICONS.phone, 'تواصل')
      + '</div>';

    html += '<section class="sec"><div class="sec-head"><h2>لماذا توب ليزر؟</h2></div>'
      + '<div class="hscroll">'
      + FEATURES.map(function (f) {
        return '<article class="fcard"><div class="ic">' + (ICONS[f.i] || '') + '</div><h3>' + esc(f.t) + '</h3><p>' + esc(f.d) + '</p></article>';
      }).join('')
      + '</div></section>';

    html += '<section class="sec"><div class="sec-head"><h2>أقسام الماكينات</h2><a class="more" href="#/machines">الكل</a></div>'
      + '<div class="hscroll">'
      + cats.map(function (c) {
        return '<a class="fcard" href="#/machines?cat=' + c.id + '" style="flex:0 0 44%;justify-content:center">'
          + '<h3 style="font-size:15px">' + esc(c.name) + '</h3>'
          + '<p style="color:var(--brand);font-weight:800;font-size:12px">' + (counts[c.id] || 0) + ' ماكينة</p></a>';
      }).join('')
      + '</div></section>';

    html += '<section class="sec"><div class="sec-head"><h2>الماكينات</h2><a class="more" href="#/machines">عرض الكل</a></div>'
      + '<div class="grid">' + machines.slice(0, 4).map(card).join('') + '</div></section>';

    html += '<section class="sec"><div class="sec-head"><h2>فيديوهات الماكينات</h2><a class="more" href="#/videos">الكل</a></div>'
      + '<div class="hscroll">'
      + VIDEOS.slice(0, 3).map(function (v) {
        return '<a class="fcard" href="#/videos" style="flex:0 0 62%;padding:0;overflow:hidden">'
          + '<div style="aspect-ratio:16/9;background:#000;position:relative"><img src="' + v.poster + '" alt="" style="width:100%;height:100%;object-fit:contain;opacity:.55">'
          + '<span class="vplay" style="width:42px;height:42px;position:absolute;inset:0;margin:auto">' + ICONS.play + '</span></div>'
          + '<div style="padding:10px 12px"><h3 style="font-size:12.5px">' + esc(v.title) + '</h3></div></a>';
      }).join('')
      + '</div></section>';

    html += '<section class="sec"><div class="sec-head"><h2>فروعنا</h2><a class="more" href="#/contact">التفاصيل</a></div>'
      + '<div class="rows">'
      + BRANCHES.map(function (b) {
        return '<a class="row" href="#/contact"><div class="rt" style="background:rgba(253,200,0,.1);font-size:22px">' + b.flag + '</div>'
          + '<div class="rb"><h3>' + esc(b.country) + '</h3><p>' + esc(b.items.map(function (x) { return x.t.replace('فرع ', ''); }).join(' · ')) + '</p></div>'
          + '<span class="chev">' + ICONS.chev + '</span></a>';
      }).join('')
      + '</div></section>';

    html += '<div class="footer">توب ليزر — ماكينات CNC والليزر<br>مصر · السعودية · الإمارات</div>';
    html += '</div>';
    els.view.innerHTML = html;
  }

  function tile(href, icon, label, external) {
    return '<a class="tile" href="' + href + '"' + (external ? ' target="_blank" rel="noopener"' : '') + '>' + icon + '<span>' + label + '</span></a>';
  }

  function card(it) {
    return '<a class="card" href="#/p/' + it.id + '">'
      + '<div class="thumb"><img src="' + it.img.replace('_1.webp', '_1_t.webp') + '" alt="' + esc(it.name) + '" loading="lazy"></div>'
      + '<div class="body">'
      + (it.badge ? '<span class="badge">' + esc(it.badge) + '</span>' : '')
      + '<h3>' + esc(it.name) + '</h3>'
      + '<span class="go">عرض التفاصيل ' + ICONS.chev + '</span>'
      + '</div></a>';
  }

  /* ---------- list ---------- */
  function renderList(section) {
    var isMachine = section === 'machine';
    var items = DATA.items.filter(function (i) { return i.section === section; });
    var cats = DATA.cats.filter(function (c) { return c.id !== 'all'; });
    var q = isMachine ? state.q : state.q2;

    var html = '<div class="screen">';
    html += '<div class="search"><div class="box">' + ICONS.search
      + '<input id="q" type="search" placeholder="' + (isMachine ? 'ابحث في الماكينات' : 'ابحث في قطع الغيار') + '" value="' + esc(q) + '">'
      + '</div></div>';

    if (isMachine) {
      html += '<div class="chips" id="cats">'
        + '<button class="chip' + (state.cat === 'all' ? ' on' : '') + '" data-cat="all">الكل<span class="n">' + items.length + '</span></button>'
        + cats.map(function (c) {
          var n = items.filter(function (i) { return i.cat === c.id; }).length;
          if (!n) return '';
          return '<button class="chip' + (state.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '">' + esc(c.name) + '<span class="n">' + n + '</span></button>';
        }).join('') + '</div>';
    }

    html += '<div id="list" style="margin-top:10px"></div></div>';
    els.view.innerHTML = html;

    var input = document.getElementById('q');
    input.addEventListener('input', function () {
      if (isMachine) state.q = input.value; else state.q2 = input.value;
      paint();
    });
    if (isMachine) {
      document.getElementById('cats').addEventListener('click', function (e) {
        var b = e.target.closest('.chip');
        if (!b) return;
        state.cat = b.dataset.cat;
        document.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
        paint();
      });
    }

    function paint() {
      var term = (isMachine ? state.q : state.q2).trim();
      var list = items.filter(function (i) {
        if (isMachine && state.cat !== 'all' && i.cat !== state.cat) return false;
        if (!term) return true;
        var hay = (i.name + ' ' + i.short + ' ' + i.desc).toLowerCase();
        return hay.indexOf(term.toLowerCase()) > -1;
      });
      var el = document.getElementById('list');
      var c = '<div class="count">' + list.length + (isMachine ? ' ماكينة' : ' قطعة غيار') + '</div>';
      if (!list.length) {
        c += '<div class="empty">لا نتائج مطابقة</div>';
      } else if (isMachine) {
        c += '<div class="grid">' + list.map(card).join('') + '</div>';
      } else {
        c += '<div class="rows">' + list.map(function (it) {
          return '<a class="row" href="#/p/' + it.id + '">'
            + '<div class="rt"><img src="' + it.img.replace('_1.webp', '_1_t.webp') + '" alt="" loading="lazy"></div>'
            + '<div class="rb"><h3>' + esc(it.name) + '</h3><p>' + esc(it.short || it.desc) + '</p></div>'
            + '<span class="chev">' + ICONS.chev + '</span></a>';
        }).join('') + '</div>';
      }
      el.innerHTML = c;
    }
    paint();
  }

  /* ---------- product ---------- */
  function renderProduct(id) {
    var it = BYID[id];
    if (!it) { els.view.innerHTML = '<div class="empty">المنتج غير موجود</div>'; return; }
    var imgs = [it.img].concat(it.gallery || []);
    var sel = state.specs[it.id] || {};

    var html = '<div class="screen">';
    html += '<div class="gallery"><div class="gal-track" id="gal">'
      + imgs.map(function (s) { return '<div class="slide"><img src="' + s + '" alt="' + esc(it.name) + '"></div>'; }).join('')
      + '</div>' + (imgs.length > 1 ? '<div class="dots" id="dots">' + imgs.map(function (_, i) { return '<i class="' + (i === 0 ? 'on' : '') + '"></i>'; }).join('') + '</div>' : '')
      + '</div>';

    html += '<div class="pd-head">'
      + (it.badge ? '<div class="pd-cat">' + esc(it.badge) + '</div>' : '')
      + '<h1>' + esc(it.name) + '</h1></div>';

    if (it.desc) html += '<div class="pd-desc">' + esc(it.desc) + '</div>';

    if (it.groups && it.groups.length) {
      html += '<section class="panel"><h2>' + ICONS.cog + ' اختر مواصفات الماكينة</h2>'
        + it.groups.map(function (g, gi) {
          return '<div class="field"><label>' + esc(g.label) + '</label><select data-g="' + gi + '">'
            + '<option value="">— اختر ' + esc(g.label) + ' —</option>'
            + g.options.map(function (o) {
              var on = sel[g.label] && sel[g.label] === o.t ? ' selected' : '';
              return '<option value="' + esc(o.t) + '"' + on + '>' + esc(o.t) + '</option>';
            }).join('')
            + '</select></div>';
        }).join('')
        + '</section>';
    }

    if (it.specs && it.specs.length) {
      html += '<section class="panel"><h2>' + ICONS.doc + ' المواصفات الفنية</h2>'
        + '<div class="tabs" id="tabs">'
        + it.specs.map(function (s, i) {
          return '<button class="tab' + (i === 0 ? ' on' : '') + '" data-i="' + i + '">' + esc(s.tab || ('مواصفة ' + (i + 1))) + '</button>';
        }).join('') + '</div>'
        + '<div class="spec-body" id="specBody">' + esc(it.specs[0].text) + '</div>'
        + '</section>';
    }

    html += '<section class="panel"><h2>' + ICONS.phone + ' التواصل والطلب</h2>'
      + '<p class="h-sub" style="margin:0 0 12px">اطلب عرض سعر لهذه الماكينة، أو تواصل مع أقرب فرع على واتساب أو البريد.</p>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap">'
      + '<button class="pill wa" data-order="1">' + ICONS.wa + ' طلب عرض سعر</button>'
      + '<a class="pill" href="' + it.url + '" target="_blank" rel="noopener">صفحة الماكينة على الموقع</a>'
      + '</div></section>';

    html += '<div class="footer">المحتوى من موقع توب ليزر الرسمي</div></div>';
    els.view.innerHTML = html;
    document.body.classList.add('has-cta');

    /* sticky CTA */
    var cta = document.createElement('div');
    cta.className = 'cta-bar';
    cta.innerHTML = '<button class="btn btn-primary" id="orderBtn">اطلب عرض سعر</button>'
      + '<a class="icon-btn" href="https://wa.me/201000573491?text=' + encodeURIComponent('مرحبًا توب ليزر، أستفسر عن: ' + it.name) + '" target="_blank" rel="noopener" aria-label="واتساب">' + ICONS.wa + '</a>';
    els.view.appendChild(cta);

    /* gallery dots */
    var gal = document.getElementById('gal');
    var dots = document.getElementById('dots');
    if (gal && dots) {
      gal.addEventListener('scroll', function () {
        var i = Math.round(gal.scrollLeft / gal.clientWidth);
        dots.querySelectorAll('i').forEach(function (d, k) { d.classList.toggle('on', k === i); });
      }, { passive: true });
    }

    /* spec tabs */
    var tabs = document.getElementById('tabs');
    if (tabs) {
      tabs.addEventListener('click', function (e) {
        var b = e.target.closest('.tab');
        if (!b) return;
        tabs.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('on', t === b); });
        document.getElementById('specBody').textContent = it.specs[+b.dataset.i].text;
      });
    }

    /* selects */
    els.view.querySelectorAll('select[data-g]').forEach(function (s) {
      s.addEventListener('change', function () {
        var g = it.groups[+s.dataset.g];
        state.specs[it.id] = state.specs[it.id] || {};
        if (s.value) state.specs[it.id][g.label] = s.value;
        else delete state.specs[it.id][g.label];
      });
    });

    function openOrder() { orderSheet(it); }
    document.getElementById('orderBtn').addEventListener('click', openOrder);
    var ob = els.view.querySelector('[data-order]');
    if (ob) ob.addEventListener('click', openOrder);
  }

  /* ---------- order sheet ---------- */
  function orderSheet(it) {
    var summary = specSummary(it);
    var ch = 'wa', branch = WA[0].num;

    var html = '<div class="grab"></div>'
      + '<h2>طلب عرض سعر</h2>'
      + '<p class="lead">' + esc(it.name) + (summary.length ? ' — ' + esc(summary.map(function (s) { return s.k + ': ' + s.v; }).join(' · ')) : '') + '</p>'
      + '<div class="field"><label>الاسم <span style="color:#f87171">*</span></label><input id="f_name" type="text" placeholder="اسمك بالكامل" autocomplete="name"></div>'
      + '<div class="field"><label>رقم الهاتف <span style="color:#f87171">*</span></label><input id="f_phone" type="tel" placeholder="01xxxxxxxxx" inputmode="tel" autocomplete="tel"></div>'
      + '<div class="field"><label>البريد الإلكتروني</label><input id="f_email" type="email" placeholder="name@example.com" inputmode="email" autocomplete="email"></div>'
      + '<div class="field"><label>الشركة / النشاط</label><input id="f_company" type="text" placeholder="اسم الشركة أو مجال العمل"></div>'
      + '<div class="field"><label>ملاحظات (اختياري)</label><textarea id="f_notes" placeholder="أي تفاصيل إضافية عن الخامة أو الإنتاج"></textarea></div>'
      + '<p class="lead" style="margin:14px 0 8px;font-weight:800;color:#e9e9ee">إرسال الطلب عبر</p>'
      + '<div class="chan" id="chan">'
      + '<button class="on" data-ch="wa">' + ICONS.wa + 'واتساب</button>'
      + '<button data-ch="mail">' + ICONS.mail + 'البريد</button>'
      + '</div>'
      + '<div id="branchWrap"><div class="chips" style="padding:0 0 4px" id="branch">'
      + WA.map(function (w, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-wa="' + w.num + '">' + w.label + '</button>'; }).join('')
      + '</div></div>'
      + '<button class="btn btn-primary btn-block" id="sendBtn" style="margin-top:8px">إرسال الطلب</button>'
      + '<p class="note">الطلب يفتح واتساب أو البريد بإرسال موجّه إلى أرقام وعنوان توب ليزر المنشورة على موقعها الرسمي — بدون أي خادم وسيط.</p>';

    els.sheetBody.innerHTML = html;
    els.sheet.hidden = false;
    document.body.classList.add('locked');

    els.sheetBody.querySelector('#chan').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      ch = b.dataset.ch;
      els.sheetBody.querySelectorAll('#chan button').forEach(function (x) { x.classList.toggle('on', x === b); });
      document.getElementById('branchWrap').style.display = ch === 'wa' ? '' : 'none';
    });
    els.sheetBody.querySelector('#branch').addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      branch = b.dataset.wa;
      els.sheetBody.querySelectorAll('#branch .chip').forEach(function (x) { x.classList.toggle('on', x === b); });
    });
    document.getElementById('sendBtn').addEventListener('click', function () {
      var name = document.getElementById('f_name').value.trim();
      var phone = document.getElementById('f_phone').value.trim();
      var email = document.getElementById('f_email').value.trim();
      var company = document.getElementById('f_company').value.trim();
      var notes = document.getElementById('f_notes').value.trim();
      if (!name) { toast('اكتب الاسم أولًا'); document.getElementById('f_name').focus(); return; }
      if (!/^[0-9+\-\s()]{7,}$/.test(phone)) { toast('اكتب رقم هاتف صحيح'); document.getElementById('f_phone').focus(); return; }
      if (ch === 'mail' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast('اكتب بريدًا صحيحًا'); document.getElementById('f_email').focus(); return; }

      var lines = ['طلب عرض سعر — تطبيق توب ليزر', 'الماكينة: ' + it.name];
      summary.forEach(function (s) { lines.push(s.k + ': ' + s.v); });
      lines.push('', 'الاسم: ' + name, 'الهاتف: ' + phone);
      if (email) lines.push('البريد: ' + email);
      if (company) lines.push('الشركة: ' + company);
      if (notes) lines.push('ملاحظات: ' + notes);
      lines.push('', 'رابط الماكينة: ' + it.url);
      var text = lines.join('\n');
      var url = ch === 'wa'
        ? 'https://wa.me/' + branch + '?text=' + encodeURIComponent(text)
        : 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('طلب عرض سعر — ' + it.name) + '&body=' + encodeURIComponent(text);
      openUrl(url);
      els.sheetBody.innerHTML = '<div class="grab"></div>'
        + '<div class="sent"><div class="ok">' + ICONS.check + '</div>'
        + '<h3>جهّزنا طلبك</h3>'
        + '<p>' + (ch === 'wa' ? 'لو واتساب فتح، اضغط إرسال داخل المحادثة لإتمام الطلب.' : 'لو برنامج البريد فتح، اضغط إرسال لإتمام الطلب.') + '</p>'
        + '<button class="btn btn-ghost btn-block" id="copyBtn">نسخ نص الطلب</button>'
        + '<div class="preview">' + esc(text) + '</div>'
        + '<p class="note">لم يفتح شيء؟ استخدم زر النسخ وأرسل النص على واتساب ' + WA[0].num + ' أو ' + EMAIL + '.</p>'
        + '<button class="btn btn-primary btn-block" id="againBtn" style="margin-top:10px">رجوع للماكينة</button></div>';
      document.getElementById('copyBtn').addEventListener('click', function () {
        navigator.clipboard.writeText(text).then(function () { toast('تم نسخ نص الطلب'); }, function () { toast('تعذّر النسخ'); });
      });
      document.getElementById('againBtn').addEventListener('click', closeSheet);
    });
  }

  function closeSheet() {
    els.sheet.hidden = true;
    els.sheetBody.innerHTML = '';
    document.body.classList.remove('locked');
  }
  els.sheet.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closeSheet(); });

  /* ---------- videos ---------- */
  function renderVideos() {
    var html = '<div class="screen"><div class="sec-head" style="margin-top:18px"><h2>فيديوهات الماكينات</h2></div>'
      + '<p class="section-note" style="margin-bottom:14px">فيديوهات توب ليزر لبعض الماكينات أثناء العمل.</p>';
    html += VIDEOS.map(function (v) {
      return '<article class="vcard"><div class="vframe" data-id="' + v.id + '">'
        + '<div class="vposter"><img src="' + v.poster + '" alt=""><span class="vplay">' + ICONS.play + '</span></div>'
        + '</div><div class="vmeta"><h3>' + esc(v.title) + '</h3><p>' + esc(v.note) + '</p></div></article>';
    }).join('');
    html += '<div class="section-note">المزيد من الفيديوهات على قناة توب ليزر على يوتيوب.</div>';
    html += '<div class="footer"><a href="https://www.youtube.com/@TopLaserEg" target="_blank" rel="noopener">قناة توب ليزر على يوتيوب ↗</a></div></div>';
    els.view.innerHTML = html;

    els.view.querySelectorAll('.vframe').forEach(function (f) {
      f.addEventListener('click', function () {
        if (f.dataset.loaded) return;
        var id = f.dataset.id;
        f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0" title="" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
        f.dataset.loaded = '1';
      }, { once: true });
    });
  }

  /* ---------- contact ---------- */
  function renderContact() {
    var html = '<div class="screen">';
    html += '<div class="sec-head" style="margin-top:18px"><h2>تواصل معنا</h2></div>';
    html += '<div class="ccard"><h3>' + ICONS.wa + ' واتساب</h3><p>اختر الفرع الأقرب لك</p><div class="acts">'
      + WA.map(function (w) {
        return '<a class="pill wa" href="https://wa.me/' + w.num + '" target="_blank" rel="noopener">' + ICONS.wa + w.label + '</a>';
      }).join('') + '</div></div>';

    html += '<div class="ccard"><h3>' + ICONS.mail + ' البريد الإلكتروني</h3><p>' + EMAIL + '</p><div class="acts">'
      + '<a class="pill" href="mailto:' + EMAIL + '">' + ICONS.mail + EMAIL + '</a></div></div>';

    html += '<div class="ccard"><h3>' + ICONS.phone + ' الهاتف</h3><div class="acts">'
      + WA.map(function (w) {
        return '<a class="pill" href="tel:+' + w.num + '">' + ICONS.phone + w.label + ' +' + w.num + '</a>';
      }).join('')
      + '<a class="pill" href="tel:+20222046505">' + ICONS.phone + 'القاهرة +20222046505</a></div></div>';

    BRANCHES.forEach(function (b) {
      html += '<div class="ccard"><h3><span class="flag">' + b.flag + '</span> ' + esc(b.country) + '</h3>'
        + b.items.map(function (x) {
          return '<p style="margin-top:6px"><b style="color:#e9e9ee;font-weight:700">' + esc(x.t) + '</b><br>' + esc(x.d) + '</p>';
        }).join('')
        + '<div class="acts"><a class="pill wa" href="https://wa.me/' + b.wa + '" target="_blank" rel="noopener">' + ICONS.wa + 'واتساب</a>'
        + (b.items[0].tel ? '<a class="pill" href="tel:' + b.items[0].tel + '">' + ICONS.phone + b.items[0].tel + '</a>' : '')
        + '</div></div>';
    });

    html += '<div class="ccard"><h3>' + ICONS.wrench + ' الصيانة والوظائف</h3>'
      + '<p>طلب صيانة عبر نموذج الموقع الرسمي، والتقديم على الوظائف عبر البريد.</p><div class="acts">'
      + '<a class="pill" href="https://toplaser-eg.com/%D8%A7%D9%84%D8%B5%D9%8A%D8%A7%D9%86%D8%A9" target="_blank" rel="noopener">نموذج الصيانة ↗</a>'
      + '<a class="pill" href="mailto:careers@toplaser-eg.com">careers@toplaser-eg.com</a>'
      + '</div></div>';

    html += '<div class="footer">توب ليزر — ماكينات CNC والليزر<br><a href="https://toplaser-eg.com" target="_blank" rel="noopener">الموقع الرسمي ↗</a></div></div>';
    els.view.innerHTML = html;
  }

  /* ---------- nav chrome ---------- */
  els.back.addEventListener('click', function () {
    if (history.length > 1) history.back(); else location.hash = '#/';
  });
  window.addEventListener('scroll', function () {
    els.bar.classList.toggle('scrolled', window.scrollY > 6);
  }, { passive: true });

  /* ---------- splash ---------- */
  function splash() {
    var seen = false;
    try { seen = !!sessionStorage.getItem('tl_splash'); sessionStorage.setItem('tl_splash', '1'); } catch (e) { }
    if (seen) { els.splash.classList.add('gone'); return; }
    var done = function () { els.splash.classList.add('gone'); };
    setTimeout(done, 2050);
    els.splash.addEventListener('click', done);
  }

  /* ---------- install ---------- */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    els.install.hidden = false;
  });
  els.install.addEventListener('click', function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; els.install.hidden = true; });
    } else {
      toast('من قائمة المتصفح: إضافة إلى الشاشة الرئيسية');
    }
  });
  window.addEventListener('appinstalled', function () { els.install.hidden = true; });

  /* ---------- boot ---------- */
  window.addEventListener('hashchange', route);
  load().then(function () {
    route();
    splash();
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }
  }).catch(function () {
    els.view.innerHTML = '<div class="empty">تعذّر تحميل البيانات. افتح التطبيق مرة أخرى.</div>';
  });
})();

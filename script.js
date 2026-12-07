(function () {
  'use strict';
  var RAD = Math.PI / 180;
  var mod = function (n, m) { return ((n % m) + m) % m; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     Example content. Replace titles, years and descriptions with your own.
     Artwork below is generated in the browser as a stand-in for photos.
     ------------------------------------------------------------------ */
  /* Each project:
       title  – shown next to the big picture and on the wheel
       desc   – one short line, shown on the wheel screen
       text   – the full description (a list = one paragraph per item), shown when you scroll down
       image  – the big picture; thumb – the small wheel picture
       images – extra pictures shown when you scroll down (add as many as you like)
       video  – optional; replaces the big picture */
  var PROJECTS = [
    { theme: 'Books', title: 'A photobook inspired by She and her cat by Makoto Shinkai', year: '2025',
      desc: 'A playful book through the eyes of a cat.',
      text: ['A photobook insired by the book "she and her cat" by Makoto Shinkai. The photos are taken in the perspective of a cat. And the fragile folded pages are the traces left behind. Meaning that traces are fragile and can either remain or slowly disappear. The cover is a barrier grid animation show casing a toy of a cat.'],
      image: 'content/insidefold.jpg', thumb: 'content/catfront.jpg',
      images: ['content/catfront.jpg', 'content/insidefold.jpg']
    },
    { theme: 'Books', title: 'Fake it till you make it; The index', year: '2025',
      desc: 'A book about indexing.',
      text: ['This book is a design of the text "fake it till you make it by Anthony Grafton". The text is about indexing so I decided to make the book itself one big index. The main text has different hieraghies with different keywords. You can search for these keywords in the index next to the main text.'],
      image: 'content/typecontent.jpg', thumb: 'content/typebook.jpg',
      images: ['content/typebook.jpg', 'content/typecontent.jpg']
    },
    { theme: 'Videos', title: 'Raveled', year: '2025',
      desc: 'Photo novel about childhood memories that strangely distort.',
      text: ['A photo novel inspired by "le jetee". The pictures are made with an analog camera and then scanned in by me. It\'s about someone that remembers her childhood memories but for some reason her memories start to change and she can\'t really remember who was actually in her childhood.'],
      image: 'content/frontraveled.jpg', video: '<iframe src="https://player.vimeo.com/video/1253411474?autopause=0&amp;player_id=0&amp;app_id=58479" width="5712" height="4284" frameborder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="Suse_raveled"></iframe>', thumb: 'content/frontraveled.jpg',
      images: ['content/frontraveled.jpg']
    },
      { theme: 'Poster', title: 'Punctuation', year: '2025',
      desc: 'How does the sound of a punctuation look?',
      text: ['A poster of an interpretation of a punctuation mark. It resembles how you can see an exclamation mark when it\'s being spoken.Your able to see different ways of how people pronounce it.'],
      image: 'content/poster.jpg', thumb: 'content/poster.jpg',
      images: ['content/poster.jpg']
    },

    { theme: 'Installations', title: 'Memory of a lake', year: '2025',
      desc: 'Screenprinted poster for a small production company.',
      text: ['This was a design research project about preservation. In my case I wanted to prerserve this place that is changing because of the climate changes. I made a map where you can see the place and coordinates some of the coordinates have pieces of plants attached to it. The plants are preserved in resin and some also have a personal memory. Each of the items also have a little text about why it is either dissapearing or changing'],
      image: 'content/fullmap2.jpeg', thumb: 'content/fullmap.jpeg',
      images: ['content/Detail.jpeg', 'content/detail2.jpeg']
    }
  ];

  var N = PROJECTS.length;

  /* The wheel shows one flat list of rows: a heading for each theme, then its projects. */
  var THEMES = ['Books', 'Videos', "Poster",  "Installations", "Websites"];
  var ROWS = [];
  THEMES.forEach(function (t) {
    ROWS.push({ head: t });
    PROJECTS.forEach(function (P, i) { if (P.theme === t) ROWS.push({ p: i }); });
  });
  var R = ROWS.length;
  function rowAt(i) { return ROWS[mod(i, R)]; }
  function isProject(i) { return rowAt(i).p !== undefined; }
  function stepProject(i, dir) { var n = i + dir; while (!isProject(n)) n += dir; return n; }
  function nearestProject(i) {
    for (var k = 0; k < R; k++) { if (isProject(i + k)) return i + k; if (isProject(i - k)) return i - k; }
    return i;
  }

  /* ---------- generated artwork ---------- */
  

  function rng(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function makeArt(i, w, h) {
    var pal = PAL[i % PAL.length], style = STYLES[i % STYLES.length], r = rng(1000 + i * 97);
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var g = c.getContext('2d');
    var u = Math.min(w, h * .75) / 720, f = Math.max(1, w / h);
    var bg0 = pal[0], bg1 = pal[1], A = pal[2], B = pal[3], C = pal[4], k;
    var grd = g.createLinearGradient(0, 0, w * .3, h);
    grd.addColorStop(0, bg0); grd.addColorStop(1, bg1);
    g.fillStyle = grd; g.fillRect(0, 0, w, h);

    if (style === 'sun') {
      var sx = w * (.36 + r() * .28), sy = h * (.34 + r() * .08), R = 720 * u * (.26 + r() * .07);
      g.fillStyle = A; g.beginPath(); g.arc(sx, sy, R, 0, 7); g.fill();
      g.fillStyle = bg0;
      for (k = 0; k < 5; k++) g.fillRect(sx - R, sy + R * .15 + k * R * .17, R * 2, (3 + k * 2.2) * u);
      for (k = 0; k < 10; k++) {
        g.globalAlpha = .92 - k * .06; g.fillStyle = [B, C, A][k % 3];
        g.fillRect(0, h * .6 + (k * k * 3.2 + k * 14) * u, w, (4 + k * 3) * u);
      }
      g.globalAlpha = 1;
    } else if (style === 'arcs') {
      var ox = r() < .5 ? 0 : w, oy = h * (.25 + r() * .5);
      for (k = 0; k < 16; k++) {
        g.strokeStyle = [A, B, C][k % 3]; g.lineWidth = (10 + r() * 10) * u; g.globalAlpha = .35 + r() * .6;
        var a0 = r() * 6.28; g.beginPath(); g.arc(ox, oy, (70 + k * 46) * u * f, a0, a0 + 1.2 + r() * 3); g.stroke();
      }
      g.globalAlpha = 1;
    } else if (style === 'blocks') {
      var cols = Math.max(6, Math.round(w / (120 * u))), rows = Math.max(8, Math.round(h / (120 * u)));
      var cw = w / cols, ch = h / rows, x, y;
      for (y = 0; y < rows; y++) for (x = 0; x < cols; x++) {
        if (r() < .42) {
          g.fillStyle = [A, B, C, bg1][Math.floor(r() * 4)]; g.globalAlpha = .55 + r() * .45;
          g.fillRect(x * cw + 6, y * ch + 6, cw - 12, ch - 12);
        }
      }
      g.globalAlpha = 1; g.strokeStyle = B; g.lineWidth = 6 * u; g.beginPath(); g.arc(w * .5, h * .42, 720 * u * .3, 0, 7); g.stroke();
    } else if (style === 'waves') {
      for (k = 0; k < 26; k++) {
        var y0 = h * .15 + k * h * .033;
        g.strokeStyle = [A, B, C][k % 3]; g.globalAlpha = .4 + .6 * (1 - k / 26); g.lineWidth = (2 + (k % 4)) * u;
        g.beginPath();
        for (var xx = 0; xx <= w; xx += 8) {
          var yy = y0 + Math.sin(xx * .012 + k * .5 + i) * (10 + k * 1.6) * u + Math.sin(xx * .031 + k) * 6 * u;
          if (xx) g.lineTo(xx, yy); else g.moveTo(xx, yy);
        }
        g.stroke();
      }
      g.globalAlpha = 1;
    } else {
      var cx = w * .5, cy = h * .42;
      for (k = 1; k <= 7; k++) {
        var rx = k * 46 * u * f, ry = k * 46 * u * (.5 + r() * .35), rot = (f > 1 ? (r() - .5) * .8 : r() * Math.PI), t = r() * Math.PI * 2;
        g.globalAlpha = .45; g.strokeStyle = C; g.lineWidth = 2 * u;
        g.beginPath(); g.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); g.stroke();
        var px = cx + rx * Math.cos(t) * Math.cos(rot) - ry * Math.sin(t) * Math.sin(rot);
        var py = cy + rx * Math.cos(t) * Math.sin(rot) + ry * Math.sin(t) * Math.cos(rot);
        g.globalAlpha = 1; g.fillStyle = k % 2 ? A : B; g.beginPath(); g.arc(px, py, (5 + r() * 9) * u, 0, 7); g.fill();
      }
      g.fillStyle = A; g.beginPath(); g.arc(cx, cy, 16 * u, 0, 7); g.fill();
    }

    for (k = 0; k < w * h / 170; k++) {
      g.fillStyle = 'rgba(255,255,255,' + (r() * .06).toFixed(3) + ')';
      g.fillRect(r() * w, r() * h, 1 + r() * 1.5, 1 + r() * 1.5);
    }
    var v = g.createLinearGradient(0, h * .55, 0, h);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)');
    g.fillStyle = v; g.fillRect(0, h * .55, w, h * .45);
    return c;
  }

     var ART = [], WIDE = [], THUMB = [];
   PROJECTS.forEach(function (p) {
     ART.push(p.image); WIDE.push(p.image); THUMB.push(p.thumb || p.image);
   });
   document.getElementById('aboutArt').src = 'content/Frontimage.jpg';

  /* ---------- elements ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var app = $('app'), wheelEl = $('wheel'), disc = $('disc'), ticksEl = $('ticks'), cardsEl = $('cards');
  var shotA = $('shotA'), shotB = $('shotB'), frame = $('frame'), caption = $('caption');
  var capTitle = $('capTitle'), capDesc = $('capDesc'), capCode = $('capCode');
  var pager = $('pager');

  /* ---------- wheel slots ---------- */
  var SL = 5, slots = [];
  for (var s = -SL; s <= SL; s++) {
    var card = document.createElement('button');
    card.type = 'button'; card.className = 'card';
    card.innerHTML = '<span class="card-in"><img class="thumb" alt="" draggable="false"><span class="meta"><span class="m-title"></span><span class="m-sub"></span></span><span class="head-label"></span></span>';
    var tick = document.createElement('i'); tick.className = 'tick';
    var pip = document.createElement('i'); pip.className = 'pip';
    cardsEl.appendChild(card); ticksEl.appendChild(tick); ticksEl.appendChild(pip);
    slots.push({ s: s, card: card, tick: tick, pip: pip, img: card.querySelector('img'),
      t: card.querySelector('.m-title'), u: card.querySelector('.m-sub'), h: card.querySelector('.head-label'),
      p: -1, vis: null, on: null, tab: null });
  }

  function fill(sl, rowIdx) {
    var row = ROWS[rowIdx];
    sl.p = rowIdx;
    if (row.head !== undefined) {
      sl.card.classList.add('is-head');
      sl.h.textContent = row.head;
      sl.card.setAttribute('aria-label', 'Theme: ' + row.head);
      return;
    }
    var P = PROJECTS[row.p];
    sl.card.classList.remove('is-head');
    sl.img.src = THUMB[row.p];
    sl.t.textContent = P.title; sl.u.textContent = [P.cat, P.year].filter(Boolean).join(' / ');
    sl.card.setAttribute('aria-label', [P.title, P.cat, P.year].filter(Boolean).join(', '));
  }

  /* ---------- geometry ---------- */
  var W, H, Rd, cx, cy, base, sg, ra, rt, ri, step, stepPx, mobile = false, showPips = false;
  var pos = 1, target = 1, dragging = false, shown = -1;

  function layout() {
    mobile = window.matchMedia('(max-width: 760px)').matches;
    W = wheelEl.clientWidth; H = wheelEl.clientHeight;
    var spacing;
    if (!mobile) {
      Rd = clamp(H * .27, 180, 230); cx = W + Rd * .12; cy = H / 2;
      base = 180; sg = -1; ra = Rd - 26; rt = Rd - 11; spacing = 62;
      app.style.setProperty('--stageB', '0px');
    } else {
      Rd = clamp(W * .7, 200, 300);
      var topY = H - 125; cy = topY + Rd; cx = W / 2;
      base = 270; sg = 1; ra = Rd - 46; rt = Rd - 12; spacing = 72;
      app.style.setProperty('--stageB', (H - topY + 10) + 'px');
    }
    step = spacing / ra / RAD; stepPx = ra * step * RAD;
    ri = ra - 132 - 14; showPips = !mobile && ri > 40;
    app.style.setProperty('--Rd', Rd + 'px');
    disc.style.left = (cx - Rd) + 'px'; disc.style.top = (cy - Rd) + 'px';
    disc.style.width = disc.style.height = (2 * Rd) + 'px';
    slots.forEach(function (sl) { sl.pip.style.display = showPips ? '' : 'none'; });
    render();
  }

  function fade(ad) {
    var maxD = Math.min(4.6, R / 2), fs = Math.max(.6, maxD - 1.4);
    if (ad >= maxD) return 0;
    if (ad <= fs) return 1;
    return 1 - (ad - fs) / (maxD - fs);
  }

  function place(el, r, deg, rot) {
    var phi = (base + deg) * RAD;
    el.style.transform = 'translate(' + (cx + r * Math.cos(phi)).toFixed(1) + 'px,' + (cy + r * Math.sin(phi)).toFixed(1) + 'px) rotate(' + rot.toFixed(2) + 'deg)';
  }

  function render() {
    var idx = Math.round(pos), frac = pos - idx;
    for (var k = 0; k < slots.length; k++) {
      var sl = slots[k], d = sl.s - frac, p = mod(idx + sl.s, R), isP = ROWS[p].p !== undefined;
      if (sl.p !== p) fill(sl, p);
      var ang = sg * d * step, o = fade(Math.abs(d)), vis = o > .02;
      place(sl.card, ra, ang, ang);
      sl.card.style.opacity = o.toFixed(3);
      if (sl.vis !== vis) { sl.vis = vis; sl.card.style.visibility = vis ? 'visible' : 'hidden'; }
      var tab = vis && isP ? 0 : -1;
      if (sl.tab !== tab) { sl.tab = tab; sl.card.tabIndex = tab; }
      var on = isP && Math.abs(d) < .5;
      if (sl.on !== on) {
        sl.on = on; sl.card.classList.toggle('is-active', on); sl.pip.classList.toggle('is-active', on);
        if (on) sl.card.setAttribute('aria-current', 'true'); else sl.card.removeAttribute('aria-current');
      }
      var angT = sg * (d + .5) * step, oT = fade(Math.abs(d + .5));
      place(sl.tick, rt, angT, angT + (mobile ? 90 : 0));
      sl.tick.style.opacity = oT.toFixed(3);
      if (showPips) { place(sl.pip, ri, ang, 0); sl.pip.style.opacity = isP ? o.toFixed(3) : 0; }
    }
    setActive(rowAt(dragging ? nearestProject(Math.round(pos)) : target).p);
  }

  /* ---------- detail section: every project, one after another ---------- */
  var listEl = $('projectList');
  var CUE = '<span>More</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  /* all projects in wheel order, starting with the selected one */
  function projectOrder(a) {
    var order = [];
    ROWS.forEach(function (r) { if (r.p !== undefined) order.push(r.p); });
    var k = order.indexOf(a);
    return order.slice(k).concat(order.slice(0, k));
  }

  function fullscreen(v) {
    var f = v.requestFullscreen || v.webkitRequestFullscreen;
    if (f) f.call(v); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  }

  /* pause a video when it scrolls out of view */
  var vidIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (!x.isIntersecting) x.target.pause(); });
  }, { threshold: 0 }) : null;

    /* landscape picture → wide box, portrait picture → tall box */
  function orient(img, box) {
    function set() {
      var wide = img.naturalWidth >= img.naturalHeight;
      box.classList.toggle('is-landscape', wide);
      box.classList.toggle('is-portrait', !wide);
    }
    if (img.complete && img.naturalWidth) set(); else img.addEventListener('load', set);
  }

  function projectBlock(a, first) {
    var P = PROJECTS[a], block = el('article', 'project');
    block.setAttribute('aria-label', P.title);

    /* first screen: big picture (or video) + title */
    var hero = el('div', 'detail' + ((P.video || P.vimeo) ? ' has-video' : ''));
    var media = el('div', 'detail-media'), text = el('div', 'detail-text');
    text.appendChild(el('h2', '', P.title));
 if (P.vimeo) {
  var wrap = el('div', 'detail-embed');
  var fr = document.createElement('iframe');
  fr.src = 'https://player.vimeo.com/video/' + P.vimeo + '?autopause=0&player_id=0&app_id=58479';
  fr.allow = 'autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share';
  fr.setAttribute('allowfullscreen', '');
  fr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  fr.title = P.title;
  fr.loading = 'lazy';
  wrap.appendChild(fr);
  media.appendChild(wrap);
} else if (P.video) {
  var v = el('video', 'detail-video');
  v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.src = P.video;
  if (WIDE[a]) v.poster = WIDE[a];
  media.appendChild(v);
  if (vidIO) vidIO.observe(v);
} else {
  var img = el('img', 'detail-shot'); img.src = ART[a]; img.alt = P.title;
  if (!first) img.loading = 'lazy';
  media.appendChild(img);
}

    hero.appendChild(media); hero.appendChild(text); 

    /* scroll down: more pictures + full description */
    var more = el('div', 'more'), pics = P.images || [];
    more.id = 'more-' + a;
    if (pics.length) {
      var gal = el('div', 'gallery');
      pics.forEach(function (src, k) {
               var box = el('figure', 'box is-landscape');
        var im = el('img'); im.src = src; im.alt = P.title + ', picture ' + (k + 1); im.loading = 'lazy';
        box.appendChild(im); orient(im, box); gal.appendChild(box);
      });
      more.appendChild(gal);
    } else {
      more.classList.add('no-gallery');
    }
    var mt = el('div', 'more-text');
    mt.appendChild(el('h3', '', P.title));
    var meta = [P.cat, P.year].filter(Boolean).join(' · ');
    if (meta) mt.appendChild(el('p', 'more-meta', meta));
    var full = el('div', 'full');
    [].concat(P.text || P.desc || []).forEach(function (t) { full.appendChild(el('p', '', t)); });
    mt.appendChild(full);
    more.appendChild(mt);

    block.appendChild(hero); block.appendChild(more);
    return block;
  }

  function updateDetail(a) {
    listEl.querySelectorAll('video').forEach(function (v) { v.pause(); if (vidIO) vidIO.unobserve(v); });
    listEl.innerHTML = '';
    projectOrder(a).forEach(function (p, k) { listEl.appendChild(projectBlock(p, k === 0)); });
  }

  /* ---------- stage ---------- */
  var layers = [shotA, shotB], top = 0;
  function setActive(a) {
    if (a === shown) return;
    var first = shown === -1; shown = a;
    var P = PROJECTS[a];
    updateDetail(a);
    capTitle.textContent = P.title; capDesc.textContent = P.desc; capCode.textContent = P.code || '';
    frame.setAttribute('aria-label', [P.title, P.cat, P.year].filter(Boolean).join(', '));
    if (first) { layers[0].src = WIDE[a]; return; }
    var next = layers[1 - top], cur = layers[top];
    next.src = WIDE[a]; next.style.zIndex = 2; cur.style.zIndex = 1;
    next.classList.remove('in'); void next.offsetWidth; next.classList.add('in');
    top = 1 - top;
    caption.classList.remove('swap'); void caption.offsetWidth; caption.classList.add('swap');
  }

  /* ---------- motion ---------- */
  var raf = 0, last = 0;
  function frameTick(t) {
    var dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    if (!dragging) {
      var diff = target - pos;
      if (reduce || Math.abs(diff) < .0005) pos = target;
      else pos += diff * (1 - Math.pow(.0008, dt));
    }
    render();
    raf = (dragging || pos !== target) ? requestAnimationFrame(frameTick) : 0;
  }
  function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frameTick); } }
  function go(dir) { if (R < 2) return; target = stepProject(target, dir); kick(); }

  /* ---------- input ---------- */
  $('prev').addEventListener('click', function () { go(-1); });
  $('next').addEventListener('click', function () { go(1); });
  if (N < 2) pager.hidden = true;


  slots.forEach(function (sl) {
    sl.card.addEventListener('click', function () {
      if (suppress || sl.s === 0 && Math.abs(pos - Math.round(pos)) < .01) return;
      var t = Math.round(pos) + sl.s;
      if (!isProject(t)) t = stepProject(t, 1);
      target = t; kick();
    });
  });
  


window.addEventListener('keydown', function (e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  var t = e.target;
  if (t && /^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(t.tagName)) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
});

  var drag = null, suppress = false;
  wheelEl.addEventListener('pointerdown', function (e) {
    if (e.button > 0 || N < 2) return;
    drag = { x: e.clientX, y: e.clientY, pos0: pos, moved: false };
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 6) {
      drag.moved = true; dragging = true; wheelEl.classList.add('dragging'); kick();
    }
    if (drag.moved) pos = drag.pos0 - (mobile ? dx : dy) / stepPx;
  });
  function endDrag() {
    if (!drag) return;
    if (drag.moved) {
      target = nearestProject(Math.round(pos)); dragging = false; wheelEl.classList.remove('dragging');
      suppress = true; setTimeout(function () { suppress = false; }, 60);
    }
    drag = null; kick();
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

/* ---------- navigation (scroll to beats) ---------- */
var VIEWS = ['intro', 'projects', 'detail'];
var btns = Array.prototype.slice.call(document.querySelectorAll('.rail-btn'));

function scrollToView(id) {
  var el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function setActiveRail(id) {
  if (VIEWS.indexOf(id) < 0) id = 'intro';
  railLabel.textContent = id;
  btns.forEach(function (b) {
    var on = b.getAttribute('data-go') === id;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-current', on ? 'page' : 'false');
  });
}

btns.forEach(function (b) {
  b.addEventListener('click', function () { scrollToView(b.getAttribute('data-go')); });
});

if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) setActiveRail(en.target.id);
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
  VIEWS.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

 

  /* ---------- start ---------- */
  layout();
  window.addEventListener('resize', layout);
  window.addEventListener('load', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  setActiveRail('intro');
  var startHash = location.hash.slice(1);
  if (VIEWS.indexOf(startHash) > 0) scrollToView(startHash);
})();
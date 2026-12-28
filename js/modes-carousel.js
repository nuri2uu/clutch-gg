(function () {
  if (window.__cgshow) return;
  window.__cgshow = 1;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DUR = 7000;
  var S = '<svg viewBox="0 0 1200 600" preserveAspectRatio="xMaxYMid slice" xmlns="http://www.w3.org/2000/svg">';
  function grid(c) {
    var g = '';
    for (var x = 0; x <= 1200; x += 60) g += '<path d="M' + x + ' 0V600" stroke="' + c + '"/>';
    for (var y = 0; y <= 600; y += 60) g += '<path d="M0 ' + y + 'H1200" stroke="' + c + '"/>';
    return '<g stroke-width="1">' + g + '</g>';
  }
  function big(t, x, y, s, c) {
    return (
      '<text x="' +
      x +
      '" y="' +
      y +
      '" font-family="Oswald,Arial Narrow,sans-serif" font-weight="700" font-size="' +
      s +
      '" fill="none" stroke="' +
      c +
      '" stroke-width="2" text-anchor="middle" letter-spacing="4">' +
      t +
      '</text>'
    );
  }
  function F(cx, cy, s, ox, oy, inner) {
    return (
      '<g transform="translate(' +
      cx +
      ' ' +
      cy +
      ') scale(' +
      s +
      ') translate(' +
      -ox +
      ' ' +
      -oy +
      ')">' +
      inner +
      '</g>'
    );
  }
  var ART = {
    m5x5:
      S +
      '<defs><radialGradient id="g5" cx="82%" cy="50%" r="60%"><stop offset="0" stop-color="#3a1a0e"/><stop offset="1" stop-color="#0c0c0e"/></radialGradient></defs>' +
      '<rect width="1200" height="600" fill="url(#g5)"/>' +
      grid('rgba(255,255,255,.035)') +
      '<path d="M1060 -20L1200 -20L1000 640L860 640Z" fill="#FF4D1F" opacity=".85"/><path d="M1225 -20L1265 -20L1065 640L1025 640Z" fill="#FF4D1F" opacity=".35"/>' +
      big('5V5', 820, 430, 360, 'rgba(242,241,237,.06)') +
      F(
        1020,
        300,
        0.82,
        700,
        290,
        '<g transform="translate(520 90)" stroke="#2c2c33" stroke-width="2" fill="#141417">' +
          '<rect x="0" y="0" width="150" height="110"/><rect x="190" y="-10" width="120" height="70"/><rect x="190" y="100" width="70" height="150"/>' +
          '<rect x="30" y="160" width="120" height="70"/><rect x="0" y="290" width="200" height="110"/><rect x="250" y="300" width="90" height="100"/>' +
          '<circle cx="85" cy="60" r="44" fill="rgba(255,181,71,.09)" stroke="#FFB547" stroke-dasharray="6 6"/><circle cx="270" cy="345" r="44" fill="rgba(125,184,255,.08)" stroke="#7DB8FF" stroke-dasharray="6 6"/>' +
          '</g>' +
          '<text x="595" y="160" font-family="Oswald,sans-serif" font-weight="700" font-size="34" fill="#FFB547">B</text><text x="780" y="447" font-family="Oswald,sans-serif" font-weight="700" font-size="34" fill="#7DB8FF">A</text>' +
          '<g fill="#7DB8FF"><circle cx="560" cy="300" r="8"/><circle cx="640" cy="270" r="8"/><circle cx="720" cy="390" r="8"/><circle cx="600" cy="440" r="8"/><circle cx="820" cy="320" r="8"/></g>' +
          '<g fill="#FF6B3D"><circle cx="760" cy="160" r="8"/><circle cx="830" cy="210" r="8"/><circle cx="700" cy="120" r="8"/><circle cx="880" cy="140" r="8"/><circle cx="790" cy="250" r="8"/></g>' +
          '<path d="M560 300L640 270" stroke="rgba(125,184,255,.35)" stroke-width="2" stroke-dasharray="4 6"/>',
      ) +
      '</svg>',
    clutch:
      S +
      '<defs><radialGradient id="gc" cx="80%" cy="50%" r="55%"><stop offset="0" stop-color="#4a120a"/><stop offset="1" stop-color="#0c0b0b"/></radialGradient>' +
      '<linearGradient id="cone" x1="0" x2="1"><stop offset="0" stop-color="rgba(125,184,255,.45)"/><stop offset="1" stop-color="rgba(125,184,255,0)"/></linearGradient></defs>' +
      '<rect width="1200" height="600" fill="url(#gc)"/>' +
      grid('rgba(255,255,255,.03)') +
      big('1V5', 860, 440, 380, 'rgba(255,77,31,.2)') +
      F(
        1010,
        300,
        0.85,
        850,
        320,
        '<path d="M640 330L1010 170L1010 470Z" fill="url(#cone)"/>' +
          '<circle cx="640" cy="330" r="14" fill="#7DB8FF"/><circle cx="640" cy="330" r="30" fill="none" stroke="#7DB8FF" stroke-opacity=".35" stroke-width="2"/>' +
          '<g stroke="#FF3B3B" stroke-width="5" stroke-linecap="square">' +
          '<path d="M880 190l20 20M900 190l-20 20"/><path d="M950 270l20 20M970 270l-20 20"/><path d="M905 360l20 20M925 360l-20 20"/><path d="M990 420l20 20M1010 420l-20 20"/><path d="M1040 300l20 20M1060 300l-20 20"/></g>' +
          '<text x="640" y="395" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="18" fill="#7DB8FF" letter-spacing="3">YOU</text>',
      ) +
      '</svg>',
    retake:
      S +
      '<defs><radialGradient id="gr" cx="82%" cy="50%" r="60%"><stop offset="0" stop-color="#0f2236"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient></defs>' +
      '<rect width="1200" height="600" fill="url(#gr)"/>' +
      grid('rgba(125,184,255,.05)') +
      big('RETAKE', 760, 590, 150, 'rgba(125,184,255,.08)') +
      F(
        1010,
        300,
        0.8,
        780,
        300,
        '<circle cx="780" cy="290" r="210" fill="none" stroke="rgba(255,181,71,.25)" stroke-width="3" stroke-dasharray="10 12"/>' +
          '<circle cx="780" cy="290" r="150" fill="rgba(255,181,71,.06)" stroke="rgba(255,181,71,.55)" stroke-width="3"/>' +
          '<text x="780" y="345" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="170" fill="none" stroke="#FFB547" stroke-width="3">A</text>' +
          '<g transform="translate(870 370)"><rect width="110" height="64" fill="#1d1d21" stroke="#FFB547" stroke-width="3"/><rect x="12" y="12" width="56" height="22" fill="#0A0A0B"/>' +
          '<text x="40" y="29" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="15" font-weight="700" fill="#FF3B3B">0:38</text><circle cx="88" cy="22" r="7" fill="#FF3B3B"/></g>' +
          '<g fill="#7DB8FF"><circle cx="470" cy="170" r="9"/><circle cx="440" cy="300" r="9"/><circle cx="500" cy="430" r="9"/><circle cx="560" cy="520" r="9"/></g>' +
          '<g stroke="#7DB8FF" stroke-width="2" stroke-dasharray="6 8" fill="none" opacity=".6"><path d="M470 170Q600 180 660 230"/><path d="M440 300H600"/><path d="M500 430Q590 400 640 360"/></g>',
      ) +
      '</svg>',
    dm:
      S +
      '<defs><radialGradient id="gd" cx="80%" cy="50%" r="60%"><stop offset="0" stop-color="#232328"/><stop offset="1" stop-color="#0b0b0d"/></radialGradient>' +
      '<radialGradient id="hot"><stop offset="0" stop-color="rgba(255,77,31,.45)"/><stop offset="1" stop-color="rgba(255,77,31,0)"/></radialGradient></defs>' +
      '<rect width="1200" height="600" fill="url(#gd)"/>' +
      grid('rgba(255,255,255,.03)') +
      big('FFA', 860, 450, 340, 'rgba(242,241,237,.05)') +
      F(
        1020,
        300,
        0.85,
        790,
        320,
        '<circle cx="760" cy="250" r="170" fill="url(#hot)"/><circle cx="980" cy="420" r="120" fill="url(#hot)"/><circle cx="600" cy="440" r="90" fill="url(#hot)"/>' +
          '<g stroke="#F2F1ED" stroke-width="4"><path d="M760 210v28M760 262v28M720 250h28M772 250h28"/></g><circle cx="760" cy="250" r="3" fill="#7BD88F"/>' +
          (function () {
            var s = '',
              p = [
                [640, 170],
                [880, 330],
                [960, 180],
                [620, 380],
                [1010, 450],
                [820, 470],
                [700, 300],
              ];
            p.forEach(function (q, i) {
              var x = q[0],
                y = q[1],
                c = i % 3 === 0 ? '#FF3B3B' : '#F2F1ED';
              s +=
                '<g stroke="' +
                c +
                '" stroke-width="3"><path d="M' +
                (x - 12) +
                ' ' +
                (y - 12) +
                'l7 7M' +
                (x + 12) +
                ' ' +
                (y - 12) +
                'l-7 7M' +
                (x - 12) +
                ' ' +
                (y + 12) +
                'l7 -7M' +
                (x + 12) +
                ' ' +
                (y + 12) +
                'l-7 -7"/></g>';
            });
            return s;
          })() +
          '<g font-family="JetBrains Mono,monospace" font-weight="700" font-size="20"><text x="790" y="205" fill="#FF3B3B">+1 HS</text><text x="985" y="170" fill="#F2F1ED" opacity=".6">+1</text><text x="900" y="320" fill="#F2F1ED" opacity=".6">+1</text></g>',
      ) +
      '</svg>',
    awp:
      S +
      '<defs><radialGradient id="ga" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2a3a2a"/><stop offset="1" stop-color="#101410"/></radialGradient>' +
      '<mask id="scope" maskUnits="userSpaceOnUse" x="-600" y="-200" width="2400" height="1000"><rect x="-600" y="-200" width="2400" height="1000" fill="#fff"/><circle cx="760" cy="300" r="250" fill="#000"/></mask></defs>' +
      F(
        1000,
        300,
        0.85,
        760,
        300,
        '<rect x="-600" y="-200" width="2400" height="1000" fill="url(#ga)"/>' +
          '<g fill="#18201a"><rect x="520" y="250" width="180" height="200"/><rect x="700" y="200" width="120" height="250"/><rect x="830" y="280" width="200" height="170"/><rect x="560" y="200" width="60" height="50"/></g>' +
          '<rect x="-600" y="450" width="2400" height="500" fill="#0f130f"/><rect x="742" y="232" width="16" height="40" fill="#0a0d0a"/><circle cx="750" cy="226" r="9" fill="#0a0d0a"/>' +
          '<rect x="-600" y="-200" width="2400" height="1000" fill="#050505" mask="url(#scope)"/>' +
          '<circle cx="760" cy="300" r="250" fill="none" stroke="#000" stroke-width="16"/>' +
          '<g stroke="#000" stroke-width="2.5"><path d="M510 300H1010M760 50V550"/></g>' +
          '<g stroke="#FF4D1F" stroke-width="2" opacity=".9"><path d="M760 292v16M752 300h16"/></g>',
      ) +
      big('AWP', 560, 430, 300, 'rgba(242,241,237,.05)') +
      '</svg>',
  };
  var CARDS = [
    {
      id: 'm5x5',
      name: '5x5',
      sub: '5v5 · ELO',
      tags: [
        ['5v5 · ELO', '#F2F1ED', '#222226'],
        ['На старте', '#0A0A0B', '#FF4D1F'],
      ],
      desc: 'Матчмейкинг с ELO, вето карт и отдельным сервером под каждый матч. Сервер стоит в Узбекистане, а играть на нём могут игроки всего СНГ.',
      cta: 'Найти матч',
      href: '#play',
      meta: ['<b>642</b> игрока сейчас в поиске', 'Сервер под каждый матч'],
      ok: 'Бесплатно',
    },
    {
      id: 'clutch',
      name: 'Clutch 1vX',
      sub: 'Фирменный',
      tags: [
        ['1vX', '#F2F1ED', '#222226'],
        ['Фирменный режим', '#0A0A0B', '#FF4D1F'],
      ],
      desc: 'Остаёшься один против нескольких и вытаскиваешь раунд. Лучшие клатчи недели попадают в хайлайты на главной.',
      cta: 'Играть',
      href: '#modes',
      meta: ['<b>96</b> игроков онлайн', '8 серверов'],
      ok: 'Бесплатно',
    },
    {
      id: 'retake',
      name: 'Retake',
      sub: '4v3',
      tags: [
        ['4v3', '#F2F1ED', '#222226'],
        ['Тест на старте', '#0A0A0B', '#FFB547'],
      ],
      desc: 'Бомба уже заложена. Команда возвращает плент: заход, раскидка, дефьюз до взрыва. Лучшая тренировка командной игры.',
      cta: 'Играть',
      href: '#modes',
      meta: ['<b>341</b> игрок онлайн', '24 сервера'],
      ok: 'Бесплатно',
    },
    {
      id: 'dm',
      name: 'Deathmatch',
      sub: 'FFA',
      tags: [
        ['FFA', '#F2F1ED', '#222226'],
        ['Тест на старте', '#0A0A0B', '#FFB547'],
      ],
      desc: 'Бесконечные респауны и любое оружие. Разомнись перед матчем: 10 минут DM, и прицел уже стоит на уровне головы.',
      cta: 'Разминка',
      href: '#modes',
      meta: ['<b>486</b> игроков онлайн', '14 серверов'],
      ok: 'Бесплатно',
    },
    {
      id: 'awp',
      name: 'AWP',
      sub: 'Только снайперка',
      tags: [['AWP only', '#F2F1ED', '#222226']],
      desc: 'Только снайперская винтовка. Флики, префайры и длинные прострелы: режим для тех, кто хочет стать основным AWP-ером команды.',
      cta: 'Играть',
      href: '#modes',
      meta: ['<b>97</b> игроков онлайн', '6 серверов'],
      ok: 'Бесплатно',
    },
  ];
  function card(c, i) {
    var tags = c.tags
      .map(function (t) {
        return '<span class="tag" style="color:' + t[1] + ';background:' + t[2] + '">' + t[0] + '</span>';
      })
      .join('');
    return (
      '<div class="cgs-card' +
      (i === 0 ? ' on' : '') +
      '" role="tab" tabindex="0" aria-selected="' +
      (i === 0) +
      '" aria-label="' +
      c.name +
      '" data-i="' +
      i +
      '">' +
      '<div class="cgs-art">' +
      ART[c.id] +
      '</div><div class="cgs-shade"></div><div class="cgs-bar"></div>' +
      '<div class="cgs-v">' +
      c.name +
      '<small>' +
      c.sub +
      '</small></div>' +
      '<div class="cgs-body"><div class="cgs-tags">' +
      tags +
      '</div><h3 class="cgs-name">' +
      c.name +
      '</h3><p class="cgs-desc">' +
      c.desc +
      '</p>' +
      '<div class="cgs-cta"><a class="btn btn-p" href="' +
      c.href +
      '" style="min-height:54px;font-size:18px">' +
      c.cta +
      ' →</a>' +
      '<div class="cgs-meta"><span>' +
      c.meta[0] +
      ' · ' +
      c.meta[1] +
      '</span><span class="ok">' +
      c.ok +
      ' · Premium 59 000 сум/мес</span></div></div></div></div>'
    );
  }
  function build() {
    var sec = document.createElement('section');
    sec.id = 'cg-show';
    sec.innerHTML =
      '<div class="wrap in"><div class="top"><div style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">Сейчас на серверах</span>' +
      '<h2 class="h" style="margin:0;font-size:56px">Выбери, во что играть</h2></div><div class="count"><b class="cur">01</b> / 0' +
      CARDS.length +
      '</div></div>' +
      '<div class="cgs-row" role="tablist">' +
      CARDS.map(card).join('') +
      '<a class="cgs-all" href="#modes" aria-label="Все режимы"><span class="n">18</span><span class="t">Все режимы</span><span class="ar">↓</span></a>' +
      '</div></div>';
    var row = sec.querySelector('.cgs-row'),
      cards = [].slice.call(row.querySelectorAll('.cgs-card')),
      paused = false,
      hov = null,
      cur = 0,
      timer = null,
      started = 0,
      left = DUR,
      cnt = sec.querySelector('.cur');
    function size() {
      var on = row.querySelector('.cgs-card.on');
      var w = row.clientWidth;
      var n = cards.length;
      var aw = 96 + 12;
      var full = Math.round(((w - aw - 12 * (n - 1)) * 5.6) / (5.6 + n - 1));
      row.style.setProperty('--cgs-w', Math.max(full, 600) + 'px');
    }
    function go(i, user) {
      if (i === cur && !user) return;
      cards[cur].classList.remove('on');
      cards[cur].setAttribute('aria-selected', 'false');
      cur = (i + cards.length) % cards.length;
      var c = cards[cur];
      var bar = c.querySelector('.cgs-bar');
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
      c.classList.add('on');
      c.setAttribute('aria-selected', 'true');
      cnt.textContent = '0' + (cur + 1);
      arm(DUR);
    }
    function arm(ms) {
      clearTimeout(timer);
      if (reduce) return;
      left = ms;
      started = performance.now();
      if (paused) return;
      timer = setTimeout(function () {
        go(cur + 1);
      }, ms);
    }
    row.style.setProperty('--cgs-t', DUR + 'ms');
    cards.forEach(function (c, i) {
      c.addEventListener('click', function (e) {
        if (i !== cur) {
          e.preventDefault();
          go(i, true);
        }
      });
      c.addEventListener('mouseenter', function () {
        clearTimeout(hov);
        if (i !== cur)
          hov = setTimeout(function () {
            go(i, true);
          }, 110);
      });
      c.addEventListener('mouseleave', function () {
        clearTimeout(hov);
      });
      c.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          if (i !== cur) {
            e.preventDefault();
            go(i, true);
          }
        }
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          go(cur + 1, true);
          cards[cur].focus();
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          go(cur - 1, true);
          cards[cur].focus();
        }
      });
    });
    row.addEventListener('mouseenter', function () {
      if (reduce) return;
      paused = true;
      clearTimeout(timer);
      left = Math.max(0, left - (performance.now() - started));
      row.classList.add('paused');
    });
    row.addEventListener('mouseleave', function () {
      clearTimeout(hov);
      if (reduce) return;
      paused = false;
      row.classList.remove('paused');
      arm(left);
    });
    sec.querySelector('.cgs-all').addEventListener('click', function (e) {
      var m = document.getElementById('modes');
      if (!m) return;
      e.preventDefault();
      var hd = document.querySelector('header');
      var off = hd && getComputedStyle(hd).position === 'fixed' ? hd.offsetHeight : 0;
      var y = m.getBoundingClientRect().top + scrollY - off;
      scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    });
    addEventListener('resize', size);
    sec.__start = function () {
      size();
      arm(DUR);
    };
    return sec;
  }
  var sec = null;
  function mount() {
    var modes = document.getElementById('modes');
    if (!modes || !modes.parentNode) return;
    if (sec && sec.isConnected) return;
    if (!sec) sec = build();
    modes.parentNode.insertBefore(sec, modes);
    sec.__start();
  }
  function tick() {
    mount();
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', function () {
      setInterval(tick, 700);
      tick();
    });
  else {
    setInterval(tick, 700);
    tick();
  }
})();

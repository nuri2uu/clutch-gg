(function () {
  if (window.__cgfx) return;
  window.__cgfx = 1;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function boot() {
    var root = document.createElement('div');
    root.id = 'cgfx';
    root.innerHTML =
      '<canvas></canvas><div id="cg-feed" aria-hidden="true"></div><div id="cg-flash"></div><div id="cg-round" aria-hidden="true"></div>' +
      '<div id="cg-hud" aria-hidden="true"><div class="l"><div class="blk"><span class="sm">HP</span><span class="big" id="cg-hp">100</span><span class="sm">БРОНЯ</span><span class="big" id="cg-ar">100</span></div></div>' +
      '<div class="r"><div class="blk"><span class="sm" id="cg-wpn">AK-47</span><span class="big" id="cg-ammo">30</span><span class="sm">/ 90</span></div></div></div>';
    document.documentElement.appendChild(root);
    document.documentElement.classList.add('cgfx');
    var cv = root.querySelector('canvas'),
      cx = cv.getContext('2d'),
      W = 0,
      H = 0,
      dpr = Math.min(2, window.devicePixelRatio || 1);
    function rs() {
      W = innerWidth;
      H = innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    rs();
    addEventListener('resize', rs);

    /* ---- tracers, smoke, shells ---- */
    var tr = [],
      sm = [],
      sh = [],
      nades = [];
    function tracer() {
      var fromLeft = Math.random() < 0.5,
        y = H * (0.15 + Math.random() * 0.7);
      var x0 = fromLeft ? -60 : W + 60,
        x1 = fromLeft ? W + 60 : -60,
        y1 = y + (Math.random() - 0.5) * H * 0.35;
      tr.push({
        x0: x0,
        y0: y,
        x1: x1,
        y1: y1,
        t: 0,
        d: 380 + Math.random() * 260,
        c: Math.random() < 0.5 ? '255,181,71' : '125,184,255',
      });
    }
    function burst() {
      var n = 2 + Math.floor(Math.random() * 3),
        i = 0;
      (function f() {
        tracer();
        if (++i < n) setTimeout(f, 90);
      })();
    }
    function nade() {
      var x0 = W * (0.1 + Math.random() * 0.25),
        x1 = W * (0.55 + Math.random() * 0.35);
      if (Math.random() < 0.5) {
        var t = x0;
        x0 = W - x0;
        x1 = W - x1;
      }
      nades.push({
        x0: x0,
        y0: H + 20,
        x1: x1,
        y1: H * (0.25 + Math.random() * 0.35),
        t: 0,
        d: 1300,
        kind: Math.random() < 0.6 ? 'smoke' : 'flash',
      });
    }
    function smoke(x, y) {
      for (var i = 0; i < 26; i++)
        sm.push({
          x: x + (Math.random() - 0.5) * 30,
          y: y + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.35 - 0.05,
          r: 18 + Math.random() * 26,
          g: 0.35 + Math.random() * 0.35,
          a: 0,
          life: 0,
          max: 520 + Math.random() * 260,
        });
    }
    var last = performance.now();
    function frame(now) {
      var dt = Math.min(50, now - last);
      last = now;
      cx.clearRect(0, 0, W, H);
      for (var i = tr.length - 1; i >= 0; i--) {
        var b = tr[i];
        b.t += dt;
        var p = b.t / b.d;
        if (p >= 1.15) {
          tr.splice(i, 1);
          continue;
        }
        var hx = b.x0 + (b.x1 - b.x0) * Math.min(1, p),
          hy = b.y0 + (b.y1 - b.y0) * Math.min(1, p);
        var tl = Math.max(0, p - 0.18),
          tx = b.x0 + (b.x1 - b.x0) * tl,
          ty = b.y0 + (b.y1 - b.y0) * tl;
        var g = cx.createLinearGradient(tx, ty, hx, hy);
        g.addColorStop(0, 'rgba(' + b.c + ',0)');
        g.addColorStop(1, 'rgba(' + b.c + ',' + (p > 1 ? 0.0 : 0.55) + ')');
        cx.strokeStyle = g;
        cx.lineWidth = 1.6;
        cx.beginPath();
        cx.moveTo(tx, ty);
        cx.lineTo(hx, hy);
        cx.stroke();
      }
      for (var j = nades.length - 1; j >= 0; j--) {
        var n = nades[j];
        n.t += dt;
        var q = Math.min(1, n.t / n.d);
        var x = n.x0 + (n.x1 - n.x0) * q,
          y = n.y0 + (n.y1 - n.y0) * q - Math.sin(q * Math.PI) * H * 0.35;
        cx.save();
        cx.translate(x, y);
        cx.rotate(q * 14);
        cx.fillStyle = n.kind === 'smoke' ? '#7a8a7a' : '#d8d8d8';
        cx.fillRect(-4, -7, 8, 14);
        cx.fillStyle = '#FF4D1F';
        cx.fillRect(-4, -9, 8, 3);
        cx.restore();
        if (q >= 1) {
          nades.splice(j, 1);
          if (n.kind === 'smoke') smoke(x, y);
          else {
            var f = document.getElementById('cg-flash');
            f.style.background =
              'radial-gradient(circle at ' + x + 'px ' + y + 'px,rgba(255,255,255,.55),rgba(255,255,255,0) 45%)';
            f.classList.remove('on');
            void f.offsetWidth;
            f.classList.add('on');
          }
        }
      }
      for (var k = sm.length - 1; k >= 0; k--) {
        var s = sm[k];
        s.life += dt;
        if (s.life > s.max * 6) {
          sm.splice(k, 1);
          continue;
        }
        s.x += s.vx * dt * 0.06;
        s.y += s.vy * dt * 0.06;
        s.r += dt * 0.004;
        var lp = s.life / (s.max * 6),
          al = (lp < 0.08 ? lp / 0.08 : 1 - (lp - 0.08) / 0.92) * 0.1;
        var gg = cx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        var c = Math.round(150 * s.g + 60);
        gg.addColorStop(0, 'rgba(' + c + ',' + c + ',' + c + ',' + al + ')');
        gg.addColorStop(1, 'rgba(' + c + ',' + c + ',' + c + ',0)');
        cx.fillStyle = gg;
        cx.beginPath();
        cx.arc(s.x, s.y, s.r, 0, 6.3);
        cx.fill();
      }
      for (var m = sh.length - 1; m >= 0; m--) {
        var e = sh[m];
        e.t += dt;
        if (e.t > 900) {
          sh.splice(m, 1);
          continue;
        }
        e.vy += dt * 0.0018;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.rot += dt * 0.02;
        cx.save();
        cx.globalAlpha = 1 - e.t / 900;
        cx.translate(e.x, e.y);
        cx.rotate(e.rot);
        cx.fillStyle = '#C9A24A';
        cx.fillRect(-1.5, -4, 3, 8);
        cx.restore();
      }
      requestAnimationFrame(frame);
    }
    /* летящие объекты (трассеры, гранаты, гильзы) отключены по просьбе: слишком много анимации */

    /* ---- shooting on click ---- */
    var ammo = 30,
      reserve = 90,
      hp = 100,
      ar = 100,
      weapons = ['AK-47', 'M4A1-S', 'AWP', 'Desert Eagle', 'USP-S'];
    var elA = document.getElementById('cg-ammo'),
      elW = document.getElementById('cg-wpn'),
      elHP = document.getElementById('cg-hp'),
      elAR = document.getElementById('cg-ar');
    function setAmmo() {
      elA.textContent = ammo;
      elA.classList.toggle('reload', ammo === 0);
      elA.parentNode.querySelector('.sm:last-child').textContent = '/ ' + reserve;
    }
    var reloading = false;
    function reload() {
      if (reloading || reserve === 0) return;
      reloading = true;
      elA.textContent = '…';
      setTimeout(function () {
        var need = 30 - ammo,
          take = Math.min(need, reserve);
        ammo += take;
        reserve -= take;
        if (reserve === 0) reserve = 90;
        reloading = false;
        setAmmo();
      }, 900);
    }
    addEventListener('keydown', function (e) {
      if (e.key === 'r' || e.key === 'R' || e.key === 'к' || e.key === 'К') reload();
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 5) {
        elW.textContent = weapons[n - 1];
      }
    });
    addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      if (reloading) return;
      if (ammo === 0) {
        reload();
        return;
      }
      ammo--;
      setAmmo();
      var hs = Math.random() < 0.22;
      var h = document.createElement('div');
      h.className = 'cg-hit' + (hs ? ' hs' : '');
      h.style.left = e.clientX + 'px';
      h.style.top = e.clientY + 'px';
      root.appendChild(h);
      setTimeout(function () {
        h.remove();
      }, 400);
      var tag = e.target && e.target.closest ? e.target.closest('a,button,input,select,textarea') : null;
      if (!tag) {
        var o = document.createElement('div');
        o.className = 'cg-hole';
        o.style.left = e.clientX + 'px';
        o.style.top = e.clientY + 'px';
        root.appendChild(o);
        setTimeout(function () {
          o.remove();
        }, 2700);
      }
      var d = document.createElement('div');
      d.className = 'cg-dmg';
      d.textContent = hs ? '−100 HEADSHOT' : '−' + (18 + Math.floor(Math.random() * 20));
      d.style.left = e.clientX + 'px';
      d.style.top = e.clientY - 26 + 'px';
      root.appendChild(d);
      setTimeout(function () {
        d.remove();
      }, 950);
      if (hs)
        addKill(
          'Вы',
          weapons.indexOf(elW.textContent) >= 0 ? elW.textContent : 'AK-47',
          bots[Math.floor(Math.random() * bots.length)],
          true,
          true,
        );
    });
    setAmmo();

    /* ---- kill feed ---- */
    var ct = ['b1zon', 'qorasuv', 'zarbdor', 'lochin_awp', 'temir', 'azizbek', 'nuri2u'],
      bots = ['bot_Farhod', 'bot_Sardor', 'bot_Jasur', 'bot_Kamol', 'bot_Dilshod'],
      tt = ['burgut', 'sher', 'tulpor', 'qalqon', 'bahodir', 'arslon'],
      wp = ['AK-47', 'M4A1-S', 'AWP', 'Desert Eagle', 'USP-S', 'Glock-18', 'HE', 'MP9'];
    var hsIcon =
      '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#FF3B3B" stroke-width="1.8"><circle cx="8" cy="7" r="4.5"/><path d="M5 14h6"/></svg>';
    var feed = document.getElementById('cg-feed');
    function addKill(a, w, v, hs, me) {
      return;
      var el = document.createElement('div');
      el.className = 'cg-k' + (me ? ' me' : '');
      el.innerHTML =
        '<span class="' +
        (me ? 'ct' : Math.random() < 0.5 ? 'ct' : 't') +
        '">' +
        a +
        '</span><span class="w">' +
        w +
        '</span>' +
        (hs ? hsIcon : '') +
        '<span class="' +
        (me ? 't' : Math.random() < 0.5 ? 't' : 'ct') +
        '">' +
        v +
        '</span>';
      feed.appendChild(el);
      while (feed.children.length > 5) feed.firstChild.remove();
      setTimeout(function () {
        el.classList.add('out');
        setTimeout(function () {
          el.remove();
        }, 420);
      }, 4200);
    }
    function pick(a) {
      return a[Math.floor(Math.random() * a.length)];
    }
    if (!reduce)
      (function loopK() {
        addKill(pick(ct), pick(wp), pick(tt), Math.random() < 0.35, false);
        setTimeout(loopK, 2200 + Math.random() * 2600);
      })();

    /* ---- HUD from scroll: HP drops as you go deeper, armor too ---- */
    function onScroll() {
      var max = document.documentElement.scrollHeight - innerHeight,
        p = max > 0 ? scrollY / max : 0;
      var nh = Math.max(1, Math.round(100 - p * 99)),
        na = Math.max(0, Math.round(100 - p * 130));
      if (nh !== hp) {
        hp = nh;
        elHP.textContent = hp;
        elHP.style.color = hp < 30 ? '#FF3B3B' : '';
      }
      if (na !== ar) {
        ar = na;
        elAR.textContent = ar;
      }
      if (p > 0.985 && !window.__cgWin) {
        window.__cgWin = 1;
        banner('Раунд выигран', 'Clutch 1v5 · MVP');
      }
      if (p < 0.9) window.__cgWin = 0;
    }
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---- round banners on section entry ---- */
    var rb = document.getElementById('cg-round');
    function banner(t, s) {
      return;
      rb.innerHTML = t + (s ? '<small>' + s + '</small>' : '');
      rb.classList.remove('on');
      void rb.offsetWidth;
      rb.classList.add('on');
    }
    var seen = {};
    var labels = {
      modes: ['Выбор режима', '18 режимов на серверах'],
      play: ['Матч найден', 'Подтвердите за 20 секунд'],
      ai: ['Демка загружена', 'AI-тренер разбирает раунд'],
      tournaments: ['Раунд 1', 'Регистрация открыта'],
      rating: ['Новый ранг', 'Сезон 1'],
      premium: ['Бай-тайм', 'Premium — 59 000 сум в месяц'],
    };
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(
        function (es) {
          es.forEach(function (en) {
            if (en.isIntersecting && en.intersectionRatio > 0.35) {
              var id = en.target.id;
              if (!seen[id] && labels[id]) {
                seen[id] = 1;
                banner(labels[id][0], labels[id][1]);
              }
            }
          });
        },
        { threshold: [0.35] },
      );
      function watch() {
        Object.keys(labels).forEach(function (id) {
          var el = document.getElementById(id);
          if (el && !el.__cgw) {
            el.__cgw = 1;
            io.observe(el);
          }
        });
      }
      watch();
      setInterval(watch, 1500);
    }

    /* ---- flashbang on logo double-click, F key ---- */
    function flash() {
      var f = document.getElementById('cg-flash');
      f.style.background = '#fff';
      f.classList.remove('on');
      void f.offsetWidth;
      f.classList.add('on');
    }
    addEventListener('dblclick', function (e) {
      if (e.target.closest && e.target.closest('header a')) flash();
    });
    addEventListener('keydown', function (e) {
      if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') flash();
    });

    setTimeout(function () {
      banner('Раунд начался', 'Сыграй свой клатч');
    }, 900);
  }
  function wait() {
    if (document.querySelector('header')) setTimeout(boot, 300);
    else setTimeout(wait, 200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wait);
  else wait();
})();

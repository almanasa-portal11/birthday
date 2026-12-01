(() => {
  const $ = (s) => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);

  // ---- البيانات ----
  const saved = Common.read();
  const D = Object.assign({
    n: 'صديقي', g: 'm', f: '', i: '', t: 'night', s: 'party', a: 1,
    m: 'هذه نسخة تجريبية من البطاقة 🎉\nاصنع بطاقتك الخاصة باسم من تحب ورسالتك أنت.',
  }, saved || {});
  if (!Common.THEMES.some((t) => t.id === D.t)) D.t = 'night';
  if (!Common.STICKERS[D.s]) D.s = 'party';
  document.body.dataset.theme = D.t;
  document.title = `عيد ميلاد سعيد يا ${D.n} 🎂`;

  $('#giftName').textContent = D.n;
  const who = $('#who');
  who.textContent = D.n;
  if (D.n.length > 9) who.classList.add('long');
  $('#kicker').textContent = Common.youAre(D.g);
  if (D.f) { $('#from').textContent = D.f; }
  const img = Common.safeImg(D.i);
  if (img) {
    const p = $('#photo');
    p.onload = () => { $('#photoBox').hidden = false; };
    p.onerror = () => { $('#photoBox').hidden = true; };
    p.src = img;
  }

  // ---- ستيكرات وبالونات ----
  const set = Common.STICKERS[D.s].list;
  for (let i = 0; i < 12; i++) {
    const e = document.createElement('span');
    e.className = 'floater'; e.textContent = set[i % set.length];
    e.style.cssText = `--x:${rand(2, 92)}%;--y:${rand(4, 88)}%;--s:${rand(26, 52)}px;--d:${rand(4, 8)}s;--dx:${rand(-30, 30)}px;animation-delay:${-rand(0, 6)}s`;
    $('#floaters').append(e);
  }
  ['var(--a)', 'var(--b)', 'var(--c)'].forEach((col, k) => {
    for (let i = 0; i < 3; i++) {
      const b = document.createElement('i');
      b.className = 'balloon';
      b.style.cssText = `--x:${rand(2, 90)}%;--col:${col};--d:${rand(11, 18)}s;--delay:${-rand(0, 14) - k}s`;
      $('#balloons').append(b);
    }
  });

  // ---- قصاصات ملونة ----
  const cv = $('#fx'), cx = cv.getContext('2d');
  let W, H, R, parts = [], running = false;
  const size = () => { R = devicePixelRatio || 1; W = cv.width = innerWidth * R; H = cv.height = innerHeight * R; };
  size(); addEventListener('resize', size);
  const colors = () => {
    const cs = getComputedStyle(document.body);
    return ['--a', '--b', '--c'].map((v) => cs.getPropertyValue(v).trim()).concat('#ffffff');
  };
  function burst(x, y, n = 100) {
    const cols = colors();
    n = reduce ? Math.round(n / 3) : n;
    for (let i = 0; i < n; i++) {
      parts.push({
        x: x * R, y: y * R, vx: rand(-9, 9) * R, vy: rand(-17, -4) * R, g: 0.38 * R,
        w: rand(7, 14) * R, h: rand(4, 8) * R, r: rand(0, 6.28), vr: rand(-.3, .3), c: cols[i % cols.length],
      });
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  function tick() {
    cx.clearRect(0, 0, W, H);
    parts = parts.filter((p) => p.y < H + 40 * R);
    for (const p of parts) {
      p.vy += p.g; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
    }
    if (parts.length) requestAnimationFrame(tick); else { running = false; cx.clearRect(0, 0, W, H); }
  }

  // ---- لحن عيد الميلاد ----
  let ac, master, muted = false, playing = false;
  const F = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
  const song = [['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
    ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
    ['G4', .75], ['G4', .25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
    ['F5', .75], ['F5', .25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 2]];
  function melody() {
    if (!D.a || playing) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
      if (!master) { master = ac.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ac.destination); }
      let t = ac.currentTime + 0.05; const beat = 0.4;
      song.forEach(([n, d]) => {
        const o = ac.createOscillator(), g = ac.createGain(), len = d * beat;
        o.type = 'triangle'; o.frequency.value = F[n];
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + len * .95);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + len); t += len;
      });
      playing = true; setTimeout(() => { playing = false; }, (t - ac.currentTime) * 1000);
    } catch (e) { /* الصوت غير متاح */ }
  }
  const snd = $('#sound');
  snd.onclick = () => {
    muted = !muted; snd.textContent = muted ? '🔇' : '🔊';
    if (master) master.gain.value = muted ? 0 : 1;
    if (!muted) melody();
  };

  // ---- المرحلة 1: فتح الهدية ----
  const gift = $('#gift');
  let opened = false;
  gift.onclick = () => {
    if (opened) return; opened = true;
    gift.classList.add('open');
    const r = gift.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 40, 120);
    melody();
    if (D.a) snd.hidden = false;
    setTimeout(() => {
      $('#giftStage').classList.add('gone');
      setTimeout(() => {
        $('#giftStage').hidden = true;
        const ps = $('#partyStage'); ps.hidden = false; ps.classList.add('in');
        burst(innerWidth / 2, innerHeight * .3, 130);
      }, 480);
    }, 1000);
  };

  // ---- المرحلة 2: إطفاء الشموع ثم الرسالة ----
  const cake = $('#cake');
  let blown = false;
  cake.onclick = () => {
    if (blown) return; blown = true;
    cake.classList.add('out');
    const r = cake.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 30, 150);
    $('#hint').hidden = true;
    setTimeout(showNote, 650);
  };

  function showNote() {
    const note = $('#note');
    note.hidden = false; note.classList.add('pop');
    note.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    const chars = Array.from(D.m), typed = $('#typed'), rest = $('#rest');
    const done = () => { typed.textContent = D.m; rest.textContent = ''; if (D.f) $('#from').hidden = false; $('#again').hidden = false; };
    if (reduce) return done();
    const step = chars.length > 260 ? 14 : 32;
    let i = 0;
    (function next() {
      i++;
      typed.textContent = chars.slice(0, i).join('');
      rest.textContent = chars.slice(i).join('');
      if (i < chars.length) setTimeout(next, step); else done();
    })();
  }

  $('#replay').onclick = () => {
    burst(innerWidth * .2, innerHeight * .6, 90); burst(innerWidth * .8, innerHeight * .6, 90);
    melody();
  };
})();

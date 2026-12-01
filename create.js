(() => {
  const $ = (s) => document.querySelector(s);
  const { THEMES, STICKERS } = Common;

  // الخيارات
  $('#themes').innerHTML = THEMES.map((t, i) =>
    `<label><input type="radio" name="theme" value="${t.id}" ${i === 0 ? 'checked' : ''}>
     <span style="--g1:${t.c[0]};--g2:${t.c[1]};--g3:${t.c[2]}"></span>${t.name}</label>`).join('');
  $('#stickers').innerHTML = Object.entries(STICKERS).map(([id, s], i) =>
    `<label><input type="radio" name="stk" value="${id}" ${i === 0 ? 'checked' : ''}><span>${s.name}</span></label>`).join('');

  const val = (name) => document.querySelector(`input[name=${name}]:checked`).value;

  // تغيير ألوان الصفحة مباشرة عند اختيار الثيم
  $('#themes').addEventListener('change', () => { document.body.dataset.theme = val('theme'); });

  // ستيكرات طافية في الخلفية
  const box = $('#floaters');
  const rand = (a, b) => a + Math.random() * (b - a);
  const fill = () => {
    box.innerHTML = '';
    STICKERS[val('stk')].list.concat(STICKERS[val('stk')].list).forEach((e) => {
      const s = document.createElement('span');
      s.className = 'floater'; s.textContent = e;
      s.style.cssText = `--x:${rand(2, 90)}%;--y:${rand(2, 92)}%;--s:${rand(26, 48)}px;--d:${rand(4, 8)}s;--dx:${rand(-30, 30)}px;animation-delay:${-rand(0, 6)}s`;
      box.append(s);
    });
  };
  fill();
  $('#stickers').addEventListener('change', fill);

  // رسائل مقترحة
  const templates = [
    (n, y) => `كل عام و${y} بخير يا ${n}! 🎉\nربي يخليك إلنا، ويفرّحك بكل يوم من أيامك، وتضل ضحكتك أحلى شي بالدنيا.\nعقبال ألف سنة وكلها فرح.`,
    (n, y) => `يا ${n}، اليوم يومك!\nوجودك بحياتنا هدية بحد ذاته، وبتمنى هالسنة تجيبلك كل اللي بتحلم فيه وأكتر.\nكل عام و${y} أجمل. 🎂`,
    (n, y) => `${n}، كل سنة و${y} طيب 💖\nشكراً إنك موجود، وشكراً على كل لحظة حلوة معك.\nتستاهل كل الخير، ويارب هالسنة تكون أحلى سنة بحياتك.`,
    (n, y) => `سنة جديدة وأنت بتزيد حلاوة 😎\nكل عام و${y} بخير يا ${n}، وعقبال ما نحتفل كل سنة سوا! 🎈`,
  ];
  let ti = 0;
  $('#suggest').onclick = () => {
    const n = $('#name').value.trim() || 'غالي';
    const y = $('#gender').value === 'f' ? 'أنتِ' : 'أنتَ';
    $('#msg').value = templates[ti++ % templates.length](n, y);
  };

  // إنشاء الرابط
  $('#f').addEventListener('submit', (e) => {
    e.preventDefault();
    const n = $('#name').value.trim(), m = $('#msg').value.trim();
    if (!n) { $('#err').textContent = 'اكتب اسم المحتفل أولاً.'; $('#name').focus(); return; }
    if (!m) { $('#err').textContent = 'اكتب رسالة، أو اضغط «اقترح لي رسالة».'; $('#msg').focus(); return; }
    $('#err').textContent = '';
    const data = {
      n, m, g: $('#gender').value, f: $('#from').value.trim(),
      i: Common.safeImg($('#img').value), t: val('theme'), s: val('stk'), a: $('#music').checked ? 1 : 0,
    };
    const url = new URL('card.html', location.href);
    url.search = ''; url.hash = 'd=' + Common.enc(data);
    const link = url.href;
    $('#link').value = link;
    $('#preview').href = link;
    $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(`عندي لك مفاجأة 🎁\n${link}`);
    $('#result').hidden = false;
    $('#result').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  $('#copy').onclick = async () => {
    const b = $('#copy'), l = $('#link');
    try { await navigator.clipboard.writeText(l.value); } catch { l.select(); document.execCommand('copy'); }
    b.textContent = 'تم النسخ ✓'; setTimeout(() => (b.textContent = 'نسخ الرابط'), 1800);
  };
  if (navigator.share) {
    $('#share').hidden = false;
    $('#share').onclick = () => navigator.share({ title: 'مفاجأة 🎁', text: 'عندي لك مفاجأة 🎁', url: $('#link').value }).catch(() => {});
  }
  $('#link').addEventListener('focus', (e) => e.target.select());
})();

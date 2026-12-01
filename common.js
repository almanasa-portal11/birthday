/* أدوات مشتركة بين صفحة الإنشاء وصفحة البطاقة */
const Common = (() => {
  const THEMES = [
    { id: 'night', name: 'ليل', c: ['#1B1035', '#42177A', '#FF4D8D'] },
    { id: 'ocean', name: 'بحر', c: ['#08213F', '#0E5A9C', '#2EE6D6'] },
    { id: 'candy', name: 'حلوى', c: ['#5B0F4B', '#C2287A', '#FFE14D'] },
    { id: 'mint', name: 'نعنع', c: ['#06322B', '#0F7A5E', '#B6FF6B'] },
  ];
  const STICKERS = {
    party: { name: 'حفلة 🎉', list: ['🎉', '🎈', '🎂', '🎁', '✨', '🥳'] },
    love: { name: 'حب 💖', list: ['💖', '🌹', '💌', '🥰', '💫', '🦋'] },
    cool: { name: 'كول 😎', list: ['😎', '🔥', '🎸', '🚀', '⚡', '🎮'] },
    cute: { name: 'كيوت 🧸', list: ['🧸', '🌈', '🦄', '🍭', '🐣', '☁️'] },
  };

  const enc = (obj) => {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let s = '';
    bytes.forEach((b) => (s += String.fromCharCode(b)));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const dec = (str) => {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    const bin = atob(str);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  };
  const read = () => {
    const m = location.hash.match(/d=([^&]+)/);
    if (!m) return null;
    try { return dec(m[1]); } catch (e) { return null; }
  };
  // يسمح فقط برابط http(s) أو مسار صورة داخل الموقع
  const safeImg = (u) => {
    u = (u || '').trim();
    if (/^https?:\/\/\S+$/i.test(u)) return u;
    if (/^[\w\-\/.]+\.(jpe?g|png|gif|webp)$/i.test(u) && !u.includes('..')) return u;
    return '';
  };
  const youAre = (g) => (g === 'f' ? 'كل عام وأنتِ بخير' : 'كل عام وأنتَ بخير');

  return { THEMES, STICKERS, enc, dec, read, safeImg, youAre };
})();

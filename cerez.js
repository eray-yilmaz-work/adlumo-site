/* Çerez izni ve Meta Pixel. Kabul edilmeden Meta'dan hiçbir şey yüklenmez.
   Pixel numarası boşken bildirim de çıkmaz. */
(() => {
  const PIXEL = '1177506048518816';
  if (!PIXEL) return;
  const oku = () => { try { return localStorage.getItem('cerez'); } catch { return null; } };
  const yaz = v => { try { localStorage.setItem('cerez', v); } catch {} };
  let yuklu = false;

  const olc = () => {
    if (yuklu) return; yuklu = true;
    const f = window.fbq = window._fbq = function () { f.callMethod ? f.callMethod(...arguments) : f.queue.push(arguments); };
    f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    const s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; document.head.append(s);
    fbq('set', 'autoConfig', false, PIXEL); // düğme ve form bilgisini kendiliğinden toplamasın
    fbq('init', PIXEL); fbq('track', 'PageView');
  };
  // WhatsApp ya da e-posta düğmesine basmak dönüşüm sayılır
  document.addEventListener('click', e => { if (yuklu && e.target.closest('.wa,.eposta,a[href^="mailto:"]')) fbq('track', 'Contact'); });

  const sor = () => {
    if (document.querySelector('.cerez')) return;
    const k = document.createElement('div'); k.className = 'cerez'; k.setAttribute('role', 'region'); k.setAttribute('aria-label', 'Çerez izni');
    k.innerHTML = '<p>Reklamlarımızın işe yarayıp yaramadığını görmek için Meta’nın çerezini kullanmak istiyoruz. İzin vermezseniz site aynı çalışır. <a href="gizlilik.html">Ayrıntılar</a></p><div><button type="button" class="dugme">Reddet</button><button type="button" class="dugme">Kabul et</button></div>';
    const [ret, kabul] = k.querySelectorAll('button');
    ret.onclick = () => { yaz('hayir'); k.remove();
      ['_fbp', '_fbc'].forEach(a => ['', '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(d => { document.cookie = `${a}=; max-age=0; path=/${d}`; }));
      if (yuklu) location.reload(); };
    kabul.onclick = () => { yaz('evet'); k.remove(); olc(); };
    document.body.append(k);
  };

  document.querySelectorAll('.cerezayar').forEach(b => { b.hidden = false; b.onclick = sor; });
  const izin = oku();
  if (izin === 'evet') olc(); else if (izin !== 'hayir') sor();
})();

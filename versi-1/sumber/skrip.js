{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rapikan = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/* kategori yang aktif selalu terlihat di baris kapsul */
{ const b = $('.kapsul'), a = $('.kapsul [aria-current]'); if (a) b.scrollLeft = a.offsetLeft - b.offsetLeft - (b.clientWidth - a.offsetWidth) / 2; }

/* pencarian */
const form = $('form.cari'), input = $('#cari'), hapus = $('.hapus');
if (form?.dataset.pindah) {
  form.addEventListener('submit', e => { e.preventDefault(); const q = input.value.trim(); location.href = form.dataset.pindah + (q ? '#cari=' + encodeURIComponent(q) : ''); });
  input.addEventListener('input', () => { hapus.hidden = !input.value; });
  hapus.addEventListener('click', () => { input.value = ''; hapus.hidden = true; input.focus(); });
} else if (form) {
  const hasil = $('#hasil'), jelajah = $('#jelajah'), kartu = $$('.karya', hasil), kabar = $('.kabar');
  const saring = (catat = true) => {
    const q = input.value.trim(), kata = rapikan(q).split(/\s+/).filter(Boolean); let n = 0;
    for (const k of kartu) { const cocok = kata.every(x => k.dataset.cari.includes(x)); k.hidden = !cocok; n += cocok; }
    hasil.hidden = !q; jelajah.hidden = !!q; hapus.hidden = !q;
    $('h2', hasil).textContent = `Hasil untuk “${q}”`; $('.kosong', hasil).hidden = n > 0;
    kabar.replaceChildren();
    if (q) { kabar.append(n ? `${n} karya cocok. ` : 'Belum ada karya yang cocok. '); if (n) { const a = document.createElement('a'); a.href = '#hasil'; a.textContent = 'Lihat hasilnya'; a.addEventListener('click', e => { e.preventDefault(); keHasil(); }); kabar.append(a); } }
    if (catat) try { history.replaceState(null, '', q ? '#cari=' + encodeURIComponent(q) : location.pathname + location.search); } catch { /* pratinjau tertentu melarang ini */ }
  };
  const keHasil = () => scrollTo({ top: hasil.getBoundingClientRect().top + scrollY - 70 });
  const dariAlamat = () => { const m = /^#cari=(.*)$/.exec(location.hash); if (!m) return; try { input.value = decodeURIComponent(m[1]); } catch { return; } saring(false); keHasil(); };
  const ulang = () => { input.value = ''; saring(); input.focus(); };
  input.addEventListener('input', () => saring());
  form.addEventListener('submit', e => { e.preventDefault(); input.blur(); if (input.value.trim()) keHasil(); });
  hapus.addEventListener('click', ulang); $('.kosong button').addEventListener('click', ulang);
  addEventListener('hashchange', dariAlamat);
  // link menu ke bagian beranda tetap bekerja saat hasil pencarian terbuka
  addEventListener('click', e => { if (e.target.closest('.menu a[href*="#"]') && input.value) { input.value = ''; saring(false); } }, true);
  input.value ? saring(false) : dariAlamat();
}

/* pemutar video di beranda */
const pemutar = $('.pemutar');
if (pemutar?.showModal) {
  const v = $('video', pemutar);
  for (const a of $$('.video')) a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault();
    v.poster = a.dataset.sampul; v.src = a.dataset.video; $('h2', pemutar).textContent = a.dataset.judul; $('p', pemutar).textContent = 'oleh ' + a.dataset.oleh; $('.tombol', pemutar).href = a.getAttribute('href');
    pemutar.showModal(); v.play().catch(() => {});
  });
  pemutar.addEventListener('close', () => { v.pause(); v.removeAttribute('src'); v.load(); });
  $('.tutup', pemutar).addEventListener('click', () => pemutar.close());
  pemutar.addEventListener('click', e => { if (e.target === pemutar) pemutar.close(); });
}

/* galeri di halaman detail */
const layar = $('.layar');
if (layar) {
  const g = $('img', layar), v = $('video', layar), tombol = $$('.pilihan button');
  for (const b of tombol) b.addEventListener('click', () => {
    for (const x of tombol) x.setAttribute('aria-pressed', x === b);
    const film = b.dataset.jenis === 'video';
    if (v) { v.hidden = !film; film ? v.play().catch(() => {}) : v.pause(); }
    g.hidden = film; if (!film) g.src = b.dataset.gambar;
  });
}

/* ponsel: tombol di bawah layar muncul setelah tombol utama terlewati, dan menepi di kaki halaman */
const beli = $('.beli');
if (beli && 'IntersectionObserver' in window) {
  const utama = $('.ringkasan .tombol'), kaki = $('footer');
  const atur = () => { const u = utama.getBoundingClientRect(); beli.classList.toggle('tampil', u.bottom < 0 && kaki.getBoundingClientRect().top > innerHeight); };
  const o = new IntersectionObserver(atur); o.observe(utama); o.observe(kaki); atur();
}

/* gerak: tilt 3D mengikuti kursor, mati bila pengguna memilih gerakan minimal */
const tenang = matchMedia('(prefers-reduced-motion:reduce)');
const derajat = +getComputedStyle(document.documentElement).getPropertyValue('--tilt') || 0;
const hidup = new Map(); let jalan = 0;
const langkah = () => {
  jalan = 0;
  for (const [el, s] of hidup) {
    s.x += (s.tx - s.x) * .14; s.y += (s.ty - s.y) * .14; s.l += (s.tl - s.l) * .14;
    el.style.setProperty('--rx', s.x.toFixed(2)); el.style.setProperty('--ry', s.y.toFixed(2)); el.style.setProperty('--ly', s.l.toFixed(2) + 'px');
    if (!s.tl && Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.l) < .05) { for (const p of ['--rx', '--ry', '--ly']) el.style.removeProperty(p); hidup.delete(el); }
  }
  if (hidup.size) jalan = requestAnimationFrame(langkah);
};
const mulai = () => { jalan ||= requestAnimationFrame(langkah); };
for (const el of $$('[data-tilt]')) {
  const kuat = +el.dataset.tilt || derajat;
  el.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || tenang.matches) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, s = hidup.get(el) || { x: 0, y: 0, l: 0 };
    s.tx = (.5 - y) * kuat; s.ty = (x - .5) * kuat; s.tl = -6; hidup.set(el, s);
    el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%'); el.style.setProperty('--sinar', 1); mulai();
  });
  el.addEventListener('pointerleave', () => { const s = hidup.get(el); if (s) { s.tx = s.ty = s.tl = 0; mulai(); } el.style.setProperty('--sinar', 0); });
}

/* parallax ringan: gambar bergeser pelan di dalam bingkainya */
const lapis = $$('#unggulan .gbr img'); let antre = 0;
const geser = () => { antre = 0; for (const el of lapis) { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue; el.style.setProperty('--py', ((r.top + r.height / 2 - innerHeight / 2) / innerHeight * -16).toFixed(1) + 'px'); } };
if (!tenang.matches && lapis.length) { addEventListener('scroll', () => { antre ||= requestAnimationFrame(geser); }, { passive: true }); addEventListener('resize', geser); geser(); }
}

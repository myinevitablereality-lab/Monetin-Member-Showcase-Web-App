// Menyusun seluruh situs dari data/showcase.json ke folder dist.
// Jalankan: node bangun.mjs   (tidak perlu memasang apa pun selain Node.js)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(akar, 'dist');
const FOTO = JSON.parse(fs.readFileSync(path.join(akar, 'data/foto.json'), 'utf8'));
const D = JSON.parse(fs.readFileSync(path.join(akar, 'data/showcase.json'), 'utf8').replace(/^﻿/, ''));

/* ---------- pemeriksaan data ---------- */
const salah = [];
const adaBerkas = (f, dari) => { if (!f || !fs.existsSync(path.join(akar, 'aset', f))) salah.push(`${dari}: berkas aset/${f} tidak ditemukan`); };
const linkAman = (u, dari) => { if (!/^(https?:\/\/|mailto:)/.test(u || '')) salah.push(`${dari}: link "${u}" harus diawali https://`); };
const unik = (daftar, nama) => { const s = new Set(); for (const x of daftar) { if (!/^[a-z0-9-]+$/.test(x.id)) salah.push(`${nama} "${x.id}": id hanya boleh huruf kecil, angka, dan tanda hubung`); if (s.has(x.id)) salah.push(`${nama} "${x.id}": id dipakai dua kali`); s.add(x.id); } };
unik(D.karya, 'Karya'); unik(D.kreator, 'Kreator'); unik(D.kategori, 'Kategori');
const kategori = id => D.kategori.find(k => k.id === id);
const kreator = id => D.kreator.find(k => k.id === id);
for (const k of D.karya) {
  const d = `Karya "${k.id}"`;
  for (const w of ['nama', 'ringkas', 'masalah', 'untuk', 'rilis']) if (!k[w]) salah.push(`${d}: kolom "${w}" belum diisi`);
  if (!Array.isArray(k.didapat) || !k.didapat.length) salah.push(`${d}: "didapat" belum diisi`);
  if (typeof k.harga !== 'number') salah.push(`${d}: "harga" harus angka, 0 untuk gratis`);
  if (Number.isNaN(Date.parse(k.rilis))) salah.push(`${d}: "rilis" harus berformat 2026-12-24`);
  if (!kategori(k.kategori)) salah.push(`${d}: kategori "${k.kategori}" tidak ada`);
  if (!kreator(k.kreator)) salah.push(`${d}: kreator "${k.kreator}" tidak ada`);
  for (const g of [k.gambar, ...(k.galeri || [])]) adaBerkas('gambar/' + g, d);
  if (k.video) { adaBerkas('video/' + k.video.berkas, d); adaBerkas('gambar/' + k.video.sampul, d); }
  linkAman(k.aksi?.url, d);
}
for (const o of D.kreator) { adaBerkas('gambar/' + o.foto, `Kreator "${o.id}"`); if (o.kontak?.situs) linkAman(o.kontak.situs, `Kreator "${o.id}"`); }
if (D.situs.formulirKarya) linkAman(D.situs.formulirKarya, 'situs.formulirKarya');
if (salah.length) { console.error('Data belum lengkap:\n- ' + salah.join('\n- ')); process.exit(1); }

/* ---------- alat bantu ---------- */
const e = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rapikan = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const harga = n => n ? 'Mulai dari Rp' + n.toLocaleString('id-ID') : 'Gratis';
const terbaru = [...D.karya].sort((a, b) => b.rilis.localeCompare(a.rilis));
// BARU: dirilis dalam 30 hari sebelum karya terakhir ditambahkan
const batasBaru = new Date(Date.parse(terbaru[0].rilis) - 30 * 864e5).toISOString().slice(0, 10);
const unggulan = D.karya.filter(k => k.unggulan);
const milik = id => terbaru.filter(k => k.kreator === id);
const alamatSitus = process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '';
const v = Date.now().toString(36);

const ikon = {
  cari: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="m13 13 5 5"/></svg>',
  putar: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 1.5v15l13-7.5z"/></svg>',
  keluar: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M6 3h9v9M15 3 4 14"/></svg>',
  rumah: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z"/></svg>',
  kotak: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>',
  orang: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/></svg>',
  tambah: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  cek: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="m3 9.5 4 4 8-9"/></svg>',
};

/* ---------- komponen ---------- */
const gambar = (r, f, alt = '', segera = false) => `<img src="${r}gambar/${f}" alt="${e(alt)}"${segera ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
const kartuKarya = (r, k, segera) => `<a class="karya" href="${r}karya/${k.id}.html" data-tilt data-cari="${e(rapikan([k.nama, k.ringkas, kategori(k.kategori).nama, kreator(k.kreator).nama, k.untuk, ...(k.kataKunci || [])].join(' ')))}">
<span class="gbr">${k.rilis >= batasBaru ? '<b class="baru">BARU</b>' : ''}${gambar(r, k.gambar, '', segera)}</span>
<span class="isi"><span class="kat">${e(kategori(k.kategori).nama)}</span><strong class="nm">${e(k.nama)}</strong><span class="rk">${e(k.ringkas)}</span><span class="kk"><span class="hg">${harga(k.harga)}</span><span class="kr">${e(kreator(k.kreator).nama)}</span><span class="ke">${ikon.keluar}</span></span></span></a>`;
const grid = (r, daftar, segera = 0) => `<div class="grid">${daftar.map((k, i) => kartuKarya(r, k, i < segera)).join('\n')}</div>`;
const kartuVideo = (r, k) => `<a class="video" href="${r}karya/${k.id}.html" data-tilt="4" data-video="${r}video/${k.video.berkas}" data-judul="${e(k.video.judul)}" data-oleh="${e(kreator(k.kreator).nama)}" data-sampul="${r}gambar/${k.video.sampul}">
<span class="gbr">${gambar(r, k.video.sampul)}<span class="putar">${ikon.putar}</span><span class="durasi">${e(k.video.durasi)}</span></span><h3>${e(k.video.judul)}</h3><p>oleh ${e(kreator(k.kreator).nama)}</p></a>`;
const kartuKreator = (r, o) => `<a class="orang" href="${r}kreator/${o.id}.html"><span class="gbr">${gambar(r, o.foto)}</span><h3>${e(o.nama)}</h3><p>${e(o.keahlian)}</p><p class="jml">${milik(o.id).length} karya</p></a>`;
const pil = (r, aktif) => `<div class="kategori"><div class="dalam"><nav class="kapsul" aria-label="Kategori karya">${[['', 'Semua', 'index.html'], ['unggulan', 'Unggulan', 'kategori/unggulan.html'], ...D.kategori.map(k => [k.id, k.nama, `kategori/${k.id}.html`])].map(([id, n, u]) => `<a href="${r}${u}"${id === aktif ? ' aria-current="page"' : ''}>${e(n)}</a>`).join('')}</nav></div></div>`;
const cari = (r, utama) => `<form class="cari" role="search" action="${r}index.html"${utama ? '' : ' data-pindah="' + r + 'index.html"'}>${ikon.cari}<input id="cari" type="search" autocomplete="off" enterkeyhint="search" aria-label="Cari karya" placeholder="${utama ? 'Cari karya, kreator, atau kata kunci' : 'Cari karya atau kreator'}"><button class="hapus" type="button" hidden>Hapus</button></form>`;
const judul = (h, p, id) => `<div class="judul"><h2${id ? ` id="${id}"` : ''}>${e(h)}</h2>${p ? `<p>${e(p)}</p>` : ''}</div>`;
const sedikit = (daftar, isi) => daftar.length < 3 ? `<div class="sedikit">${isi}</div>` : isi;
const pajang = r => D.situs.formulirKarya ? `href="${e(D.situs.formulirKarya)}" target="_blank" rel="noopener"` : `href="${r}pajang.html"`;
const jejak = (r, daftar) => `<nav class="jejak" aria-label="Lokasi halaman"><a href="${r}index.html">Beranda</a>${daftar.map(([n, u]) => u ? `<a href="${r}${u}">${e(n)}</a>` : `<span aria-current="page">${e(n)}</span>`).join('')}</nav>`;
const contoh = '<p class="contoh">Semua karya, kreator, dan harga di situs ini masih contoh.</p>';

const halaman = ({ file, title, desc, isi, kelas = '', utama = false, og, bagian = '' }) => {
  const r = '../'.repeat(file.split('/').length - 1);
  const html = `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}"><meta name="theme-color" content="#030a06">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="website"><meta property="og:locale" content="id_ID">${alamatSitus ? `<meta property="og:image" content="${alamatSitus}/gambar/${og || 'bagikan.jpg'}"><link rel="canonical" href="${alamatSitus}/${file === 'index.html' ? '' : file}">` : ''}
<link rel="icon" href="${r}gambar/ikon-situs.png" type="image/png">
<link rel="stylesheet" href="${r}gaya.css?v=${v}"></head>
<body class="${kelas}"><a class="lewati" href="#isi">Langsung ke isi</a>
<header class="kepala"><div class="dalam"><a class="logo" href="${r}index.html" aria-label="Monetin Showcase, ke beranda"><img src="${r}gambar/monetin.png" width="485" height="125" alt=""></a>${utama ? '' : cari(r, false)}<nav class="menu" aria-label="Menu utama"><a href="${r}index.html#unggulan">Karya</a><a href="${r}index.html#kreator">Kreator</a><a ${pajang(r)}>Pajang karyamu</a></nav></div></header>
<main id="isi">${isi(r)}</main>
<footer><div class="dalam"><div class="ajak"><h2>Pajang karyamu di sini</h2><p>Untuk member Monetin yang karyanya sudah bisa dipakai orang lain. Siapkan nama, harga, satu gambar, dan link pembeliannya.</p><a class="tombol" ${pajang(r)}>Ajukan karya</a></div>
<div class="bawah"><nav class="kebijakan" aria-label="Kebijakan"><a href="${r}kebijakan/privasi.html">Kebijakan privasi</a><a href="${r}kebijakan/syarat.html">Syarat penggunaan</a><a href="${r}kebijakan/pedoman.html">Pedoman karya</a><a href="${r}kebijakan/foto.html">Kredit foto</a></nav>${contoh}</div></div></footer>
<nav class="navbawah" aria-label="Menu bawah"><a href="${r}index.html"${utama ? ' aria-current="page"' : ''}>${ikon.rumah}Beranda</a><a href="${r}kategori/unggulan.html"${bagian === 'karya' ? ' aria-current="page"' : ''}>${ikon.kotak}Karya</a><a href="${r}index.html#kreator"${bagian === 'kreator' ? ' aria-current="page"' : ''}>${ikon.orang}Kreator</a><a ${pajang(r)}>${ikon.tambah}Pajang</a></nav>
<script src="${r}skrip.js?v=${v}" defer></script></body></html>`;
  const tujuan = path.join(dist, file);
  fs.mkdirSync(path.dirname(tujuan), { recursive: true });
  fs.writeFileSync(tujuan, html);
};

/* ---------- beranda ---------- */
const relung = (r, cw, ch, t, kol, brs, isi) => {
  const W = kol * cw + t, H = brs * ch + t, p = n => (n * 100).toFixed(2) + '%';
  return isi.map(([id, c, b]) => { const k = D.karya.find(x => x.id === id); return k ? `<a class="relung" href="${r}karya/${k.id}.html" style="left:${p((t + c * cw) / W)};top:${p(1 - (b + 1) * ch / H)};width:${p((cw - t) / W)};height:${p((ch - t) / H)}"><span>${e(k.nama)}<b>${harga(k.harga)}</b></span></a>` : ''; }).join('');
};
// Isi lemari mengikuti gambar lemari.webp dan lemari-ponsel.webp
const RAK = [['balas-ramah', 0, 2], ['naskah-tiga-puluh-detik', 4, 2], ['lapak-satu-halaman', 0, 1], ['wajah-kedai', 4, 1], ['buku-kas-warung', 0, 0], ['dongeng-sebelum-tidur', 1, 0], ['memotret-dekat-jendela', 2, 0], ['dapur-sepekan', 3, 0], ['ikon-pasar-pagi', 4, 0]];
const RAK_PONSEL = [['buku-kas-warung', 0, 2], ['lapak-satu-halaman', 1, 2], ['wajah-kedai', 0, 1], ['dapur-sepekan', 1, 1], ['memotret-dekat-jendela', 0, 0], ['ikon-pasar-pagi', 1, 0]];
const sub = 'Template, jasa, kelas, dan alat bantu AI yang bisa langsung kamu pakai, lengkap dengan harga dan nama pembuatnya.';

halaman({ file: 'index.html', title: 'Monetin Showcase: karya siap pakai dari kreator Monetin', desc: sub, utama: true, kelas: 'beranda', isi: r => `
<div class="pembuka"><div class="teks"><p class="label">Monetin Showcase</p><h1>Karya siap pakai dari kreator <em>Monetin</em></h1><p class="sub">${sub}</p>${cari(r, true)}<p class="kabar" role="status"></p></div>
<div class="rak rak-lebar"><img src="gambar/lemari.webp" width="2000" height="1173" alt="" fetchpriority="high">${relung(r, 2.7, 2.62, .15, 5, 3, RAK)}</div>
<div class="rak rak-ponsel"><img src="gambar/lemari-ponsel.webp" width="1000" height="1443" alt="">${relung(r, 2.7, 2.62, .15, 2, 3, RAK_PONSEL)}</div></div>
${pil(r, '')}
<div id="hasil" hidden><div class="dalam"><h2></h2>${grid(r, terbaru)}<div class="kosong" hidden><p>Tidak ada karya yang cocok dengan pencarian ini. Coba kata yang lebih umum, misalnya “foto” atau “undangan”.</p><button type="button">Tampilkan semua karya</button></div></div></div>
<div id="jelajah">
<section id="unggulan" aria-labelledby="j-unggulan"><div class="dalam">${judul('Karya Unggulan', 'Karya pilihan yang paling jelas manfaatnya sejak hari pertama dipakai.', 'j-unggulan')}${grid(r, unggulan.slice(0, 6)).slice(0, -6)}<div class="semua"><p>Lihat menurut kategori</p>${D.kategori.map(k => `<a href="kategori/${k.id}.html">${e(k.nama)}<span>${D.karya.filter(x => x.kategori === k.id).length} karya</span></a>`).join('')}</div></div></div></section>
<section id="baru" aria-labelledby="j-baru"><div class="dalam">${judul('Baru Dirilis', 'Karya yang paling akhir masuk ke etalase.', 'j-baru')}${grid(r, terbaru.slice(0, 4))}</div></section>
<section id="demo" aria-labelledby="j-demo"><div class="dalam">${judul('Video Demo', 'Lihat karyanya dipakai, kurang dari dua puluh detik.', 'j-demo')}<div class="grid">${terbaru.filter(k => k.video).slice(0, 4).map(k => kartuVideo(r, k)).join('')}</div></div></section>
<section id="kreator" aria-labelledby="j-kreator"><div class="dalam">${judul('Kenalan dengan Kreator', 'Orang di balik karya yang kamu lihat di sini.', 'j-kreator')}<div class="deret">${D.kreator.map(o => kartuKreator(r, o)).join('')}</div></div></section>
</div>
<dialog class="pemutar" aria-labelledby="judul-video"><video controls playsinline preload="none"></video><div><h2 id="judul-video"></h2><p></p><a class="tombol" href="#">Lihat karyanya</a><button type="button" class="tutup">Tutup</button></div></dialog>` });

/* ---------- kategori ---------- */
for (const k of [{ id: 'unggulan', nama: 'Unggulan', ringkas: 'Karya pilihan yang paling jelas manfaatnya sejak hari pertama dipakai.', daftar: unggulan }, ...D.kategori.map(k => ({ ...k, daftar: terbaru.filter(x => x.kategori === k.id) }))]) {
  const lain = terbaru.filter(x => !k.daftar.includes(x)).slice(0, 4);
  halaman({ file: `kategori/${k.id}.html`, title: `${k.nama} | Monetin Showcase`, desc: k.ringkas, bagian: 'karya', kelas: 'dalaman', isi: r => `${pil(r, k.id)}
<div class="dalam kepala-kategori">${jejak(r, [[k.nama]])}<h1>${e(k.nama)}</h1><p>${e(k.ringkas)}</p></div>
<section class="rapat"><div class="dalam">${k.daftar.length ? grid(r, k.daftar, 4) : '<p>Belum ada karya di kategori ini.</p>'}</div></section>
${lain.length ? `<section class="lain"><div class="dalam">${judul('Dari kategori lain')}${grid(r, lain)}</div></section>` : ''}` });
}

/* ---------- detail karya ---------- */
for (const k of D.karya) {
  const o = kreator(k.kreator), lain = milik(o.id).filter(x => x !== k), media = [k.gambar, ...(k.galeri || [])];
  const pandang = [...(k.video ? [`<button type="button" data-jenis="video" aria-pressed="true" aria-label="Video demo">${gambar('../', k.video.sampul)}<span class="putar">${ikon.putar}</span></button>`] : []),
    ...media.slice(1).concat(media[0]).map((g, i) => `<button type="button" data-gambar="../gambar/${g}" aria-pressed="${!k.video && i === 0}" aria-label="Gambar ${i + 1}">${gambar('../', g)}</button>`)];
  const besar = media[1] || media[0];
  const cta = `<a class="tombol" href="${e(k.aksi.url)}" target="_blank" rel="noopener">${e(k.aksi.label)}${ikon.keluar}</a>`;
  halaman({ file: `karya/${k.id}.html`, title: `${k.nama} oleh ${o.nama} | Monetin Showcase`, desc: k.ringkas, og: k.gambar, kelas: 'dalaman detail', isi: r => `<div class="suasana" style="--foto:url(${r}gambar/${k.gambar})"></div>
<div class="dalam">${jejak(r, [[kategori(k.kategori).nama, `kategori/${k.kategori}.html`], [k.nama]])}
<div class="muka"><div class="galeri"><div class="layar${k.video ? ' film' : ''}">${k.video ? `<video controls playsinline preload="metadata" poster="../gambar/${k.video.sampul}" src="../video/${k.video.berkas}" aria-label="${e(k.video.judul)}"></video>` : ''}<img src="../gambar/${besar}" alt="Tampilan ${e(k.nama)}"${k.video ? ' hidden' : ' fetchpriority="high"'}></div><div class="pilihan">${pandang.join('')}</div></div>
<div class="ringkasan"><p class="kat">${e(kategori(k.kategori).nama)}</p><h1>${e(k.nama)}</h1><p class="sub">${e(k.ringkas)}</p><p class="harga">${harga(k.harga)}</p>${cta}<p class="catatan">Tombol ini membuka halaman milik ${e(o.nama)}.</p>
<a class="pembuat" href="${r}kreator/${o.id}.html">${gambar(r, o.foto)}<span><b>${e(o.nama)}</b>${e(o.keahlian)}</span></a></div></div>
<div class="uraian"><div><h2>Masalah yang diselesaikan</h2><p>${e(k.masalah)}</p></div><div><h2>Untuk siapa</h2><p>${e(k.untuk)}</p></div><div class="dapat"><h2>Yang kamu dapat</h2><ul>${k.didapat.map(x => `<li>${ikon.cek}${e(x)}</li>`).join('')}</ul></div></div></div>
<section class="lain"><div class="dalam">${lain.length ? sedikit(lain, judul(`Karya lain dari ${o.nama}`) + grid(r, lain)) : judul('Karya lain di etalase') + grid(r, terbaru.filter(x => x !== k).slice(0, 4))}</div></section>
<div class="beli"><span>${harga(k.harga)}</span>${cta}</div>` });
}

/* ---------- profil kreator ---------- */
for (const o of D.kreator) halaman({ file: `kreator/${o.id}.html`, title: `${o.nama} | Monetin Showcase`, bagian: 'kreator', desc: `${o.keahlian}. ${o.bio}`, og: o.foto, kelas: 'dalaman', isi: r => `
<div class="dalam">${jejak(r, [['Kreator', 'index.html#kreator'], [o.nama]])}
<div class="profil"><span class="gbr">${gambar(r, o.foto, `Potret ${o.nama}`, true)}</span><div><h1>${e(o.nama)}</h1><p class="sub">${e(o.bio)}</p><h2>Keahlian</h2><ul class="keahlian">${o.keahlianLengkap.map(x => `<li>${e(x)}</li>`).join('')}</ul><h2>Kontak</h2><p class="kontak">${o.kontak.email ? `<a href="mailto:${e(o.kontak.email)}">${e(o.kontak.email)}</a>` : ''}${o.kontak.situs ? `<a href="${e(o.kontak.situs)}" target="_blank" rel="noopener">Buka situsnya${ikon.keluar}</a>` : ''}</p></div></div></div>
<section class="lain"><div class="dalam">${sedikit(milik(o.id), judul(`Karya ${o.nama}`) + grid(r, milik(o.id)))}</div></section>
<section><div class="dalam">${judul('Kreator lainnya')}<div class="deret lima">${D.kreator.filter(x => x !== o).slice(0, 5).map(x => kartuKreator(r, x)).join('')}</div></div></section>` });

/* ---------- halaman teks ---------- */
const teks = (file, nama, desc, isi) => halaman({ file, title: `${nama} | Monetin Showcase`, desc, kelas: 'dalaman', isi: r => `<div class="dalam naskah">${jejak(r, [[nama]])}<h1>${e(nama)}</h1>${isi(r)}</div>` });
teks('pajang.html', 'Pajang karyamu', 'Yang perlu disiapkan member Monetin sebelum mengajukan karya.', r => `
<p class="sub">Etalase ini memajang karya member Monetin yang sudah bisa dipakai orang lain. Setiap karya dibaca dulu sebelum tampil.</p>
${D.situs.formulirKarya ? `<p><a class="tombol" ${pajang(r)}>Isi formulir${ikon.keluar}</a></p>` : '<p class="info">Formulir pengajuan sedang disiapkan dan akan dibuka di halaman ini.</p>'}
<h2>Siapkan ini dulu</h2><ul><li>Nama karya dan satu kalimat tentang manfaatnya</li><li>Kategori: ${e(D.kategori.map(k => k.nama).join(', '))}</li><li>Harga, atau tulis gratis</li><li>Masalah yang diselesaikan, untuk siapa, dan apa saja yang didapat pembeli</li><li>Satu gambar tegak dengan rasio 4:5, minimal 800 piksel lebar</li><li>Link tempat orang membeli, mencoba, atau menghubungimu</li></ul>
<p>Baca juga <a href="${r}kebijakan/pedoman.html">pedoman karya</a> supaya pengajuanmu tidak perlu bolak-balik diperbaiki.</p>`);
teks('kebijakan/privasi.html', 'Kebijakan privasi', 'Data apa yang ditangani situs Monetin Showcase.', () => `
<p>Situs ini tidak meminta akun, tidak memasang iklan, dan tidak menyimpan kuki pelacak. Kata yang kamu ketik di kolom pencarian diproses di perangkatmu sendiri.</p>
<h2>Link ke luar</h2><p>Tombol Beli, Coba Demo, dan Hubungi Kreator membuka halaman milik kreator. Data yang kamu isi di sana mengikuti kebijakan kreator tersebut.</p>
<h2>Formulir pengajuan</h2><p>Pengajuan karya diisi lewat Google Forms, jadi isianmu juga mengikuti kebijakan privasi Google. Kontak yang kamu tandai tidak ditampilkan hanya dipakai untuk menghubungimu.</p>
<h2>Data kreator</h2><p>Nama, foto, bio, dan kontak kreator ditampilkan atas persetujuan mereka dan bisa diubah atau dihapus kapan saja atas permintaan kreator.</p>`);
teks('kebijakan/syarat.html', 'Syarat penggunaan', 'Hal yang perlu diketahui sebelum membeli dari kreator di etalase ini.', () => `
<p>Monetin Showcase adalah etalase. Situs ini mempertemukan pengunjung dengan kreator dan tidak memproses pembayaran.</p>
<h2>Pembelian</h2><p>Transaksi, pengiriman, dan pengembalian dana diatur langsung oleh kreator. Periksa ketentuan di halaman mereka sebelum membayar.</p>
<h2>Harga</h2><p>Harga yang tampil adalah harga awal dan bisa berubah. Harga yang berlaku adalah harga di halaman kreator.</p>
<h2>Hak cipta</h2><p>Setiap karya tetap menjadi milik kreatornya. Izin pakai mengikuti ketentuan masing-masing karya.</p>`);
teks('kebijakan/pedoman.html', 'Pedoman karya', 'Ukuran yang dipakai untuk memilih karya di Monetin Showcase.', r => `
<p>Pedoman ini membantu member mengirim karya yang siap tampil dan membantu pembeli memahami apa yang mereka lihat.</p>
<h2>Karya yang diterima</h2><ul><li>Buatan sendiri dan sudah bisa dipakai orang lain</li><li>Manfaatnya bisa dijelaskan dalam satu kalimat</li><li>Harga dan link pembeliannya jelas</li><li>Gambar milik sendiri atau berizin</li></ul>
<h2>Yang tidak ditampilkan</h2><ul><li>Karya yang menjanjikan penghasilan tertentu</li><li>Karya yang memakai merek, gambar, atau huruf tanpa izin</li><li>Link yang rusak atau mengarah ke halaman lain</li></ul>
<p>Sudah sesuai? <a ${pajang(r)}>Ajukan karyamu</a>.</p>`);
teks('kebijakan/foto.html', 'Kredit foto', 'Sumber dan lisensi foto di situs ini.', () => `
<p>Foto di situs ini berasal dari Unsplash dan dipakai dengan <a href="https://unsplash.com/license" target="_blank" rel="noopener">Lisensi Unsplash</a>, yang gratis untuk keperluan pribadi dan komersial. Warna dan potongannya sudah diubah. Fotografer di bawah ini tidak terkait dengan Monetin.</p>
<ul>${FOTO.map(f => `<li>${e(f.dipakai)}: <a href="${f.foto}" target="_blank" rel="noopener">foto</a> oleh <a href="${f.akun}" target="_blank" rel="noopener">${e(f.fotografer)}</a></li>`).join('')}</ul>`);
halaman({ file: '404.html', title: 'Halaman tidak ditemukan | Monetin Showcase', desc: 'Halaman ini tidak ada.', kelas: 'dalaman', isi: r => `<div class="dalam naskah"><h1>Relung ini kosong</h1><p class="sub">Halaman yang kamu cari tidak ada atau sudah dipindahkan.</p><p><a class="tombol" href="${r}index.html">Kembali ke etalase</a></p></div>` });
// 404 bisa muncul di alamat mana pun, jadi semua link-nya dibuat mutlak
{ const f = path.join(dist, '404.html'); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(href|src|action|data-pindah)="(?!https?:|#|mailto:|\/)/g, '$1="/')); }

/* ---------- aset ---------- */
for (const f of ['gambar', 'huruf', 'video']) fs.cpSync(path.join(akar, 'aset', f), path.join(dist, f), { recursive: true });
for (const f of ['gaya.css', 'skrip.js']) fs.copyFileSync(path.join(akar, 'sumber', f), path.join(dist, f));
console.log(`Selesai: ${D.karya.length} karya, ${D.kreator.length} kreator, ${D.kategori.length} kategori. Hasilnya ada di folder dist.`);

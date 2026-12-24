// Menyusun ketiga arah visual dari data/showcase.json.  Jalankan: node arah-visual/bangun.mjs
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const sini=path.dirname(fileURLToPath(import.meta.url)),D=JSON.parse(fs.readFileSync(path.join(sini,'../data/showcase.json'),'utf8'));
const baca=f=>fs.readFileSync(path.join(sini,'sumber',f),'utf8');
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rapikan=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const kat=id=>D.kategori.find(k=>k.id===id).nama,kre=id=>D.kreator.find(k=>k.id===id);
const harga=n=>n?'Mulai dari Rp'+n.toLocaleString('id-ID'):'Gratis';
const terbaru=[...D.karya].sort((a,b)=>b.rilis.localeCompare(a.rilis)),batas=new Date(new Date(terbaru[0].rilis)-30*864e5).toISOString().slice(0,10);
const nanti=n=>`data-nanti="${e(n)}"`;
const gbr=(f,sizes,w=800,h=1000,alt='',malas=true)=>`<img src="gambar/${f}-480.webp" srcset="gambar/${f}-480.webp 480w, gambar/${f}-${w}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${e(alt)}"${malas?' loading="lazy"':''} decoding="async">`;
const karya=(k,sizes)=>`<a class="karya" href="#${k.id}" data-tilt data-kat="${k.kategori}"${k.unggulan?' data-unggulan':''} data-cari="${e(rapikan([k.nama,k.ringkas,kat(k.kategori),kre(k.kreator).nama,...k.kataKunci].join(' ')))}" ${nanti(`Halaman detail “${k.nama}” dibuat setelah arah visual dipilih.`)}>
<span class="gbr">${k.rilis>=batas?'<b class="baru">BARU</b>':''}${gbr(k.gambar,sizes)}</span>
<span class="isi"><span class="kat">${e(kat(k.kategori))}</span><strong class="nm">${e(k.nama)}</strong><span class="rk">${e(k.ringkas)}</span><span class="kk"><span class="hg">${harga(k.harga)}</span><span class="kr">${e(kre(k.kreator).nama)}</span></span></span></a>`;
const grid=(a,s)=>`<div class="grid">${a.map(k=>karya(k,s)).join('\n')}</div>`;
const main='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 1.5v15l13-7.5z"/></svg>';
const video=(v,s)=>{const k=D.karya.find(x=>x.id===v.karya);return `<a class="video" href="#${k.id}" data-tilt="4" style="transform:perspective(1000px) translateY(var(--ly,0px)) rotateX(calc(var(--rx,0)*1deg)) rotateY(calc(var(--ry,0)*1deg));display:block" ${nanti('Video contoh dibuat setelah arah visual dipilih.')}><span class="gbr">${gbr(v.gambar,s,1120,630)}<span class="putar">${main}</span><span class="durasi">${v.durasi}</span></span><h3>${e(v.judul)}</h3><p>oleh ${e(kre(k.kreator).nama)}</p></a>`};
const orang=(o,s)=>`<a class="orang" href="#${o.id}" ${nanti(`Profil ${o.nama} dibuat setelah arah visual dipilih.`)}><span class="gbr">${gbr(o.foto,s,480,600)}</span><h3>${e(o.nama)}</h3><p>${e(o.keahlian)}</p><p class="jml">${D.karya.filter(k=>k.kreator===o.id).length} karya</p></a>`;
const cari=`<form role="search"><div class="cari"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="m13 13 5 5"/></svg><input id="cari" type="search" autocomplete="off" aria-label="Cari karya" placeholder="Cari karya, kreator, atau kata kunci"><button class="hapus" type="button" hidden>Hapus</button></div><p class="kabar" role="status"></p></form>`;
const sub='Template, jasa, kelas, dan alat bantu AI yang bisa langsung kamu pakai, lengkap dengan harga dan nama pembuatnya.';
const judul=(id,h,p)=>`<div class="judul"><h2 id="j-${id}">${h}</h2>${p?`<p>${p}</p>`:''}</div>`;
const relung=(id,l,t,w,h)=>{const k=D.karya.find(x=>x.gambar===id);const p=n=>(n*100).toFixed(2)+'%';return `<a class="relung" href="#${k.id}" style="left:${p(l)};top:${p(t)};width:${p(w)};height:${p(h)}" ${nanti(`Halaman detail “${k.nama}” dibuat setelah arah visual dipilih.`)}><span>${e(k.nama)}<b>${harga(k.harga)}</b></span></a>`};
const kisi=(cw,ch,t,cols,rows,L)=>{const W=cols*cw+t,H=rows*ch+t;return L.map(([k,c,r])=>relung(k,(t+c*cw)/W,1-(r+1)*ch/H,(cw-t)/W,(ch-t)/H)).join('')};
const benda=(f,id)=>{const k=D.karya.find(x=>x.gambar===id);return `<a class="benda" data-tilt="26" href="#${k.id}" aria-label="${e(k.nama)}" ${nanti(`Halaman detail “${k.nama}” dibuat setelah arah visual dipilih.`)}><img src="gambar/${f}-480.webp" width="480" height="480" alt=""></a>`};
const arah={
 a:{nama:'Ruang Pamer',font:['playfair'],sans:'figtree',hero:`<div class="panggung"><picture><source media="(max-width:700px)" srcset="gambar/panggung_m.webp"><img data-p=".12" data-atas data-maks="70" src="gambar/panggung.webp" width="1920" height="1080" alt="Contoh karya member di atas podium: halaman toko, cerita suara, kamera, dan kemasan kedai" fetchpriority="high"></picture></div>
<div class="dalam"><div class="teks"><p class="label">Monetin Showcase</p><h1>Karya siap pakai dari kreator <em>Monetin</em></h1><p class="sub">${sub}</p>${cari}</div></div>`},
 b:{nama:'Katalog',font:['newsreader'],sans:'instrument-sans',hero:`<div class="dalam"><p class="label">Monetin Showcase</p><h1>Karya ${benda('x_kam','kamera')} siap pakai dari ${benda('x_bulan','dongeng')} kreator ${benda('x_gelas','kedai')} <em>Monetin</em></h1><div class="bar"><p class="sub">${sub}</p>${cari}</div></div>`},
 c:{nama:'Lemari Kurasi',font:['brygada-1918'],sans:'hanken-grotesk',hero:`<div class="teks"><p class="label">Monetin Showcase</p><h1>Karya siap pakai dari kreator <em>Monetin</em></h1><p class="sub">${sub}</p>${cari}</div>
<div class="rak rak-lebar"><picture><img src="gambar/rak.webp" width="2000" height="1174" alt="" fetchpriority="high"></picture>${kisi(2.7,2.62,.15,5,3,[['balas',0,2],['naskah',4,2],['lapak',0,1],['kedai',4,1],['kas',0,0],['dongeng',1,0],['kamera',2,0],['dapur',3,0],['ikon',4,0]])}</div>
<div class="rak rak-ponsel"><picture><img src="gambar/lemari_m.webp" width="1000" height="1594" alt="" loading="lazy"></picture>${kisi(2.7,2.9,.16,2,3,[['kas',0,2],['lapak',1,2],['kedai',0,1],['dongeng',1,1],['kamera',0,0],['ikon',1,0]])}</div>`}
};
const U=D.karya.filter(k=>k.unggulan),B=terbaru.slice(0,4);
for(const[id,a]of Object.entries(arah)){
 const s4='(max-width:700px) 46vw, (max-width:1000px) 30vw, 300px',s3={a:'(max-width:700px) 46vw, 30vw',b:'(max-width:700px) 80vw, 40vw',c:'(max-width:1000px) 46vw, 24vw'}[id];
 const muka=(f,st,file)=>`@font-face{font-family:"${f}";font-style:${st};font-weight:200 900;font-display:swap;src:url(huruf/${file}) format("woff2")}`;
 const nm={playfair:'Playfair',newsreader:'Newsreader','brygada-1918':'Brygada 1918',figtree:'Figtree','instrument-sans':'Instrument Sans','hanken-grotesk':'Hanken Grotesk'};
 const css=[...a.font.flatMap(f=>['normal','italic'].map(st=>muka(nm[f],st,`${f}-${st}.woff2`))),muka(nm[a.sans],'normal',`${a.sans}-normal.woff2`)].join('')+baca('dasar.css')+baca(id+'.css')+(id==='c'?'.rak-ponsel{display:none}@media(max-width:860px){.rak-lebar{display:none}.rak-ponsel{display:block;margin-inline:var(--tepi)}}':'');
 const kirim=nanti('Tujuan tombol ini masih menunggu jawabanmu: WhatsApp, formulir, atau email.');
 const html=`<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Arah ${id.toUpperCase()}: ${a.nama}</title><meta name="robots" content="noindex">
<style>${css}</style></head><body class="arah-${id}">
<a class="lewati" href="#jelajah">Langsung ke karya</a>
<header class="kepala"><div class="dalam"><a class="logo" href="#"><img src="gambar/monetin.png" width="118" height="28" alt="Monetin"></a><nav aria-label="Menu utama"><a href="#unggulan">Karya</a><a href="#kreator">Kreator</a><a href="#pajang">Pajang karyamu</a></nav></div></header>
<main>
<div class="pembuka">${a.hero}</div>
<div class="kategori"><div class="dalam"><div class="kapsul" role="group" aria-label="Kategori karya">${[['semua','Semua'],['unggulan','Unggulan'],...D.kategori.map(k=>[k.id,k.nama])].map(([i,n])=>`<button type="button" data-kat="${i}" aria-pressed="${i==='semua'}">${e(n)}</button>`).join('')}</div></div></div>
<div id="hasil" hidden><div class="dalam"><h2></h2>${grid(terbaru,s4)}<div class="kosong" hidden><p>Tidak ada karya yang cocok dengan pencarian ini. Coba kata yang lebih umum, misalnya “foto” atau “undangan”.</p><button type="button">Tampilkan semua karya</button></div></div></div>
<div id="jelajah">
<section id="unggulan" aria-labelledby="j-unggulan"><div class="dalam">${judul('unggulan','Karya Unggulan','Enam karya pilihan yang paling jelas manfaatnya sejak hari pertama dipakai.')}${grid(U,s3)}${id==='c'?`<div class="semua"><p>Lihat menurut kategori</p>${D.kategori.map(k=>`<button type="button" data-ke="${k.id}">${e(k.nama)}<span>${D.karya.filter(x=>x.kategori===k.id).length} karya</span></button>`).join('')}</div>`:''}</div></section>
<section id="baru" aria-labelledby="j-baru"><div class="dalam">${judul('baru','Baru Dirilis','Ditambahkan ke etalase bulan ini.')}${grid(B,s4)}</div></section>
<section id="demo" aria-labelledby="j-demo"><div class="dalam">${judul('demo','Video Demo','Lihat karyanya dipakai, kurang dari satu menit.')}<div class="grid">${D.video.map((v,i)=>video(v,id==='b'&&!i?'(max-width:1000px) 90vw, 66vw':'(max-width:700px) 90vw, 46vw')).join('')}</div></div></section>
<section id="kreator" aria-labelledby="j-kreator"><div class="dalam">${judul('kreator','Kenalan dengan Kreator','Orang di balik karya yang kamu lihat di sini.')}<div class="deret">${D.kreator.map(o=>orang(o,'(max-width:700px) 46vw, 200px')).join('')}</div></div></section>
</div></main>
<footer id="pajang"><div class="dalam"><div class="ajak"><h2>Pajang karyamu di sini</h2><div><p>Untuk member Monetin yang karyanya sudah bisa dipakai orang lain. Siapkan nama, harga, satu gambar, dan link pembeliannya.</p><a class="tombol" href="#pajang" ${kirim}>Ajukan karya</a></div></div>
<div class="bawah"><nav class="kebijakan" aria-label="Kebijakan">${['Kebijakan privasi','Syarat penggunaan','Pedoman karya'].map(n=>`<a href="#pajang" ${nanti(`Halaman “${n}” dibuat setelah arah visual dipilih.`)}>${n}</a>`).join('')}</nav><p class="contoh">Semua karya, kreator, dan harga di halaman ini masih contoh.</p></div></div></footer>
<div class="pesan" role="status"></div>
<script>${baca('dasar.js')}</script></body></html>`;
 fs.writeFileSync(path.join(sini,id+'.html'),html);
}
fs.copyFileSync(path.join(sini,'sumber','banding.html'),path.join(sini,'index.html'));
console.log('Selesai: index.html, a.html, b.html, c.html');

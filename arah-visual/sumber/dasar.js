{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* pencarian dan kategori */
const input=$('#cari'),kabar=$('.kabar'),hasil=$('#hasil'),jelajah=$('#jelajah'),tombol=$$('.kapsul button'),kartu=$$('#hasil .karya'),hapus=$('.hapus');
const rapikan=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
let kat='semua';
const saring=()=>{
  const q=input.value.trim(),kata=rapikan(q).split(/\s+/).filter(Boolean);let n=0;
  for(const k of kartu){const cocok=(kat==='semua'||k.dataset.kat===kat||(kat==='unggulan'&&'unggulan'in k.dataset))&&kata.every(x=>k.dataset.cari.includes(x));k.hidden=!cocok;n+=cocok}
  const aktif=kat!=='semua'||q;hasil.hidden=!aktif;jelajah.hidden=!!aktif;hapus.hidden=!q;
  for(const b of tombol)b.setAttribute('aria-pressed',b.dataset.kat===kat);
  const nama=tombol.find(b=>b.dataset.kat===kat).textContent;
  $('h2',hasil).textContent=q?(kat==='semua'?`Hasil untuk “${q}”`:`“${q}” di ${nama}`):nama;
  $('.kosong',hasil).hidden=n>0;
  kabar.replaceChildren();
  if(q){kabar.append(n?`${n} karya cocok. `:'Belum ada karya yang cocok. ');if(n){const a=document.createElement('a');a.href='#hasil';a.textContent='Lihat hasilnya';kabar.append(a)}}
};
const keHasil=()=>{const t=$('.kategori').offsetTop;const y=document.documentElement.scrollTop;const tuju=hasil.getBoundingClientRect().top+y-80;if(y>tuju||hasil.getBoundingClientRect().top>innerHeight*.45)scrollTo({top:tuju})};
input.addEventListener('input',saring);
$('form').addEventListener('submit',e=>{e.preventDefault();input.blur();if(input.value.trim())keHasil()});
for(const b of tombol)b.addEventListener('click',()=>{kat=b.dataset.kat;saring();b.scrollIntoView({inline:'center',block:'nearest'});if(kat!=='semua')keHasil()});
for(const b of $$('[data-ke]'))b.addEventListener('click',()=>tombol.find(t=>t.dataset.kat===b.dataset.ke).click());
const ulang=()=>{input.value='';kat='semua';saring()};
hapus.addEventListener('click',()=>{input.value='';saring();input.focus()});
$('.kosong button').addEventListener('click',()=>{ulang();input.focus()});
/* halaman yang belum dibuat pada tahap ini */
const pesan=$('.pesan');let tm;
addEventListener('click',e=>{const a=e.target.closest('[data-nanti]');if(!a)return;e.preventDefault();pesan.textContent=a.dataset.nanti;pesan.classList.add('ada');clearTimeout(tm);tm=setTimeout(()=>pesan.classList.remove('ada'),3200)});
/* gerak */
const tenang=matchMedia('(prefers-reduced-motion:reduce)'),jari=matchMedia('(hover:none)');
const derajat=+getComputedStyle(document.documentElement).getPropertyValue('--tilt')||0;
const hidup=new Map();let jalan=0;
const langkah=()=>{jalan=0;for(const[el,s]of hidup){s.x+=(s.tx-s.x)*.14;s.y+=(s.ty-s.y)*.14;s.l+=(s.tl-s.l)*.14;el.style.setProperty('--rx',s.x.toFixed(2));el.style.setProperty('--ry',s.y.toFixed(2));el.style.setProperty('--ly',s.l.toFixed(2)+'px');
  if(!s.tl&&Math.abs(s.x)+Math.abs(s.y)+Math.abs(s.l)<.05){for(const p of['--rx','--ry','--ly'])el.style.removeProperty(p);hidup.delete(el)}}
  if(hidup.size)jalan=requestAnimationFrame(langkah)};
const mulai=()=>{jalan||=requestAnimationFrame(langkah)};
for(const el of $$('[data-tilt]')){
  const kuat=+el.dataset.tilt||derajat;
  el.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||tenang.matches)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;const s=hidup.get(el)||{x:0,y:0,l:0};s.tx=(.5-y)*kuat;s.ty=(x-.5)*kuat;s.tl=-6;hidup.set(el,s);el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.style.setProperty('--sinar',1);mulai()});
  el.addEventListener('pointerleave',()=>{const s=hidup.get(el);if(s){s.tx=s.ty=s.tl=0;mulai()}el.style.setProperty('--sinar',0)});
}
/* parallax: data-p = kecepatan relatif; di ponsel dikurangi separuh */
const lapis=$$('[data-p]').map(el=>({el,p:+el.dataset.p,maks:+el.dataset.maks||60}));let antre=0;
const geser=()=>{antre=0;const f=jari.matches?.5:1,h=innerHeight;for(const l of lapis){const w=l.el.parentElement.getBoundingClientRect();if(w.bottom<-200||w.top>h+200)continue;const d='atas'in l.el.dataset?-scrollY:(w.top+w.height/2-h/2);const v=Math.max(-l.maks,Math.min(l.maks,d*l.p*f));l.el.style.translate=`0 ${v.toFixed(1)}px`}};
if(!tenang.matches){addEventListener('scroll',()=>{antre||=requestAnimationFrame(geser)},{passive:true});addEventListener('resize',geser);geser()}
saring();
}

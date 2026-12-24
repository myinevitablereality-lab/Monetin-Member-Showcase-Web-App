import sharp from 'sharp';import fs from 'fs';
const [,,G,logo]=process.argv;
const src=n=>fs.existsSync(`out/${n}.png`)?`out/${n}.png`:(console.log('draf',n),`test/${n}.png`);
// kontras lembut: putih lebih cerah, gelap tetap dalam
const tone=(p,a=1.22,b=-9)=>p.linear(a,b);
const T=['kas','undangan','kamera','lapak','naskah','kedai','dongeng','dapur','balas','halaman','ikon','slide'],K=['k1','k2','k3','k4','k5','k6'],V=['v_naskah','v_lapak','v_balas','v_kas'];
const base=async(n,w,h)=>{const f=src(n);const b=await tone(sharp(f).removeAlpha().median(3)).png().toBuffer();
 // median hanya untuk area halus: campur 55% agar teks tetap tajam
 const t=await tone(sharp(f).removeAlpha()).png().toBuffer();const m=await sharp(t).composite([{input:await sharp(b).ensureAlpha(.6).png().toBuffer()}]).png().toBuffer();return sharp(m).resize(w,h,{fit:'cover',kernel:'lanczos3'})};
for(const[L,w,h]of[[T,800,1000],[K,480,600],[V,1120,630]])for(const n of L){const p=await base(n,w,h);const b=await p.png().toBuffer();if(w>480)await sharp(b).webp({quality:80,smartSubsample:true}).toFile(`${G}/${n}-${w}.webp`);await sharp(b).resize(480).webp({quality:80,smartSubsample:true}).toFile(`${G}/${n}-480.webp`)}
for(const[n,w,h]of[['panggung',1920,1080],['panggung_m',960,960],['rak',2000,1174],['lemari_m',1000,1594]]){const p=await base(n,w,h);await p.webp({quality:n[0]=='p'?80:78,smartSubsample:true}).toFile(`${G}/${n}.webp`)}
for(const n of['x_kam','x_bulan','x_gelas','x_lapak']){const f=src(n);const a=await sharp(f).ensureAlpha().extractChannel(3).toBuffer();const rgb=await tone(sharp(f).removeAlpha(),1.2,-6).toBuffer();const j=await sharp(rgb).joinChannel(a).png().toBuffer();await sharp(j).trim().resize(480,480,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).webp({quality:86}).toFile(`${G}/${n}-480.webp`)}
// logo: hapus latar gelap, sisakan bentuk aslinya
{const{data,info}=await sharp(logo).removeAlpha().raw().toBuffer({resolveWithObject:true});const o=Buffer.alloc(info.width*info.height*4);for(let i=0;i<info.width*info.height;i++){const r=data[i*3],g=data[i*3+1],b=data[i*3+2],m=Math.max(r,g,b);const a=Math.max(0,Math.min(1,(m-38)/150));for(let c=0;c<3;c++){const v=data[i*3+c];o[i*4+c]=a?Math.max(0,Math.min(255,(v-20*(1-a))/a)):0}o[i*4+3]=Math.round(a*255)}
 const p=await sharp(o,{raw:{width:info.width,height:info.height,channels:4}}).png().toBuffer();const t=await sharp(p).trim({threshold:12}).png().toBuffer({resolveWithObject:true});console.log('logo',t.info.width,t.info.height);await sharp(t.data).toFile(`${G}/monetin.png`)}

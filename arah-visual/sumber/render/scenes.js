import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const C={pine:'#11271A',forest:'#1C3D28',emerald:'#2D583C',gold:'#D5C97B',sage:'#C7D5C9',leaf:'#5F8B3E',clay:'#A8A394',cream:'#EFE8D0',paper:'#F4EFDF',terra:'#B0694A',moss:'#47703f',honey:'#C9A94F'};
export const mat=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.55,metalness:0,...o});
const gold=()=>mat('#cdb761',{roughness:.28,metalness:.75});
const G=(...k)=>{const g=new T.Group();g.add(...k.flat().filter(Boolean));return g};
const at=(o,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.setScalar(s);return o};
const M=(g,m)=>new T.Mesh(g,typeof m==='string'?mat(m):m);
const box=(w,h,d,r,m)=>M(new RoundedBoxGeometry(w,h,d,5,Math.min(r,w/2.01,h/2.01,d/2.01)),m);
const cyl=(r1,r2,h,m,s=72)=>M(new T.CylinderGeometry(r1,r2,h,s),m);
const sph=(r,m)=>M(new T.SphereGeometry(r,64,48),m);
const tor=(R,r,m,arc=Math.PI*2)=>M(new T.TorusGeometry(R,r,24,96,arc),m);
const lathe=(pts,m)=>M(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),96),m);
const ext=(sh,d,m,b=.02)=>M(new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:5,curveSegments:40}),m);
const rr=(w,h,r,x=-w/2,y=-h/2)=>{const s=new T.Shape();r=Math.min(r,w/2-.001,h/2-.001);s.moveTo(x+r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.49);return s};
// tekstur kanvas, 100 satuan gambar = 1 satuan dunia
const tex=(w,h,fn,k=900)=>{const c=document.createElement('canvas');const s=k/Math.max(w,h);c.width=w*s;c.height=h*s;const x=c.getContext('2d');x.scale(s,s);fn(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const face=(w,h,fn,o={})=>M(new T.PlaneGeometry(w,h),mat('#fff',{map:tex(w*100,h*100,fn),roughness:.6,...o}));
const R=(x,c,a,b,w,h,r=0)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const Tt=(x,c,f,s,a,b,al='left')=>{x.fillStyle=c;x.font=f;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(s,a,b)};
const SER='"Newsreader Variable"',SAN='"Figtree Variable"';
const leafShape=(l,w)=>{const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(w,l*.45,0,l);s.quadraticCurveTo(-w,l*.45,0,0);return s};
const sprig=(n=5)=>{const g=new T.Group();g.add(at(cyl(.009,.012,.9,C.leaf,12),0,.45,0));for(let i=0;i<n;i++)for(const d of[-1,1])g.add(at(ext(leafShape(.27-.02*i,.085),.004,mat(i%2?C.leaf:C.moss),.004),0,.2+i*.14,0,.25,d*.3,-d*.95));g.add(at(ext(leafShape(.22,.07),.004,C.leaf,.004),0,.88,0));return g};
const coin=()=>G(cyl(.17,.17,.045,gold()),at(tor(.135,.012,gold()),0,.023,0,Math.PI/2));

export const items={
 kas(){
  const curve=w=>new T.CubicBezierCurve(new T.Vector2(0,0),new T.Vector2(w*.25,.13),new T.Vector2(w*.6,.1),new T.Vector2(w,.035));
  const page=side=>{const w=1.02;const s=new T.Shape();s.moveTo(0,0);curve(w).getPoints(40).forEach(p=>s.lineTo(p.x,p.y));s.lineTo(w,-.02);s.lineTo(0,-.02);
   const b=M(new T.ExtrudeGeometry(s,{depth:1.42,bevelEnabled:false}),C.paper);
   const pg=new T.PlaneGeometry(w,1.42,40,1),p=pg.attributes.position;
   for(let i=0;i<p.count;i++){const u=Math.min(1,Math.max(0,(p.getX(i)+w/2)/w)),z=-p.getY(i)+.71,cu=curve(w).getPoint(u);p.setXYZ(i,cu.x,cu.y+.004,z)}pg.computeVertexNormals();
   const f=M(pg,mat('#fff',{roughness:.75,side:T.DoubleSide,map:tex(102,142,(x,W,H)=>{R(x,C.paper,0,0,W,H);if(side<0){x.translate(W,0);x.scale(-1,1)}
    Tt(x,C.forest,`500 11px ${SER}`,side<0?'Uang masuk':'Uang keluar',10,18);R(x,C.gold,10,24,W-20,1.4);
    const L=side<0?[['Kopi susu','312.000'],['Nasi bungkus','486.000'],['Gorengan','128.000'],['Titip jual','95.000'],['Es teh','74.000'],['Kerupuk','36.000'],['Lontong','210.000']]:[['Beras 10 kg','148.000'],['Gula','34.000'],['Gas','22.000'],['Telur 2 kg','58.000'],['Kopi bubuk','65.000'],['Plastik','15.000'],['Listrik','100.000']];
    L.forEach((r,i)=>{const y=38+i*11.5;if(i%2)R(x,'#e4e6d0',8,y-7.6,W-16,11);Tt(x,'#35503d',`500 5.6px ${SAN}`,r[0],11,y);Tt(x,'#35503d',`600 5.6px ${SAN}`,r[1],W-11,y,'right')});
    R(x,C.emerald,8,122,W-16,12,2);Tt(x,C.gold,`700 6px ${SAN}`,'Jumlah',12,130.4);Tt(x,C.gold,`700 6px ${SAN}`,side<0?'1.341.000':'442.000',W-12,130.4,'right')})}));
   const o=G(b,f);if(side<0)o.scale.x=-1;return o};
  const bk=G(at(box(2.16,.05,1.52,.02,mat(C.terra,{roughness:.7})),0,-.045,.71),page(-1),page(1));bk.position.z=-.71;
  const b2=at(G(bk),0,.6,-.05,.52,-.32,0);
  const cs=G([0,1,2,3,4].map(i=>at(coin(),Math.sin(i*2)*.015,.024+i*.047,Math.cos(i*3)*.015)));
  return G(at(box(1.5,.7,.5,.03,C.emerald),.1,.3,-.45,0,-.32,0),b2,at(cs,1.0,0,.85),at(G(coin(),at(coin(),.02,.047,.01)),.62,.024,1.12),at(coin(),1.32,.024,1.05))},
 undangan(){
  const s=rr(1.1,1.62,.04),hole=new T.Path();hole.moveTo(-.34,-.52);hole.lineTo(.34,-.52);hole.lineTo(.34,.2);hole.absarc(0,.2,.34,0,Math.PI);hole.lineTo(-.34,-.52);s.holes.push(hole);
  const inner=face(1.08,1.6,(x,W,H)=>{R(x,'#e3d79a',0,0,W,H);Tt(x,C.forest,`italic 400 15px ${SER}`,'Raka',54,64,'center');Tt(x,C.forest,`italic 400 9px ${SER}`,'dan',54,77,'center');Tt(x,C.forest,`italic 400 15px ${SER}`,'Dinda',54,92,'center');R(x,C.forest,46,101,16,.6);Tt(x,C.forest,`500 4.6px ${SAN}`,'Sabtu, 14 Juni',54,111,'center')},{roughness:.8});
  const hinge=at(G(at(G(ext(s,.025,mat(C.cream,{roughness:.8}),.006)),.55,0,0)),-.55,0,.03,0,-.38,0);
  const card=at(G(box(1.1,1.62,.025,.01,mat(C.gold,{roughness:.8})),at(inner,0,0,.016),hinge),.12,.86,0,-.05,.12,0);
  const env=G(box(1.35,.92,.03,.015,mat(C.moss,{roughness:.8})));const fl=new T.Shape();fl.moveTo(-.66,.44);fl.lineTo(.66,.44);fl.lineTo(0,-.12);
  env.add(at(ext(fl,.006,mat('#587f49',{roughness:.8}),.004),0,0,.016),at(cyl(.1,.1,.03,mat(C.terra,{roughness:.4})),0,-.1,.035,Math.PI/2));
  return G(card,at(env,-.5,.2,.95,-1.05,.28,.06),at(sprig(5),.82,.02,.35,-.2,0,-.3,1.1),at(sprig(4),.86,.02,.5,-.1,.3,-.7,.8))},
 badankamera(){
  const g=G(box(1.5,.92,.55,.12,mat('#20301f',{roughness:.65})),at(box(1.52,.46,.56,.06,mat(C.terra,{roughness:.75})),0,-.03,0),at(box(.62,.2,.42,.08,mat(C.clay,{roughness:.3,metalness:.5})),0,.52,0));
  const ring=(r,h,z,m)=>g.add(at(cyl(r,r,h,m),0,0,z,Math.PI/2));
  ring(.4,.22,.36,mat(C.clay,{roughness:.3,metalness:.5}));ring(.36,.24,.55,mat('#1a241b',{roughness:.5}));g.add(at(tor(.33,.028,gold()),0,0,.67));
  const gl=sph(.29,mat('#0c1f16',{roughness:.03,clearcoat:1,clearcoatRoughness:.02}));gl.scale.z=.35;gl.position.z=.63;g.add(gl);
  g.add(at(cyl(.09,.09,.08,gold()),.52,.5,0),at(cyl(.13,.13,.09,mat(C.clay,{roughness:.35,metalness:.5})),-.5,.5,0));return g},
 kamera(){
  const bowl=lathe([[0,0],[.12,0],[.14,.03],[.26,.14],[.32,.28],[.3,.28],[.24,.15],[.1,.05],[0,.05]],mat(C.cream,{side:T.DoubleSide,roughness:.4}));
  return G(at(box(1.7,.44,1.0,.03,C.emerald),-.1,.22,0,0,-.2),at(items.badankamera(),-.12,.95,0,0,-.42,0,1.05),at(box(.05,1.5,1.1,.02,mat(C.cream,{roughness:.9})),1.28,.76,-.1,0,.55,0),at(bowl,.72,0,.9),at(sph(.13,mat(C.honey,{roughness:.5})),.68,.2,.86),at(sph(.12,mat(C.terra,{roughness:.5})),.83,.19,.95))},
 lapak(){
  const f=face(1.47,1.67,(x,W,H)=>{R(x,C.paper,0,0,W,H);Tt(x,C.forest,`500 13px ${SER}`,'Keripik Bu Darmi',12,66);R(x,'#c9cdb2',12,72,84,2.6,1);R(x,'#c9cdb2',12,77,60,2.6,1);[[12,C.gold],[55,'#9db487'],[98,'#cf9a7c']].forEach(([a,c])=>{R(x,c,a,88,37,40,3);R(x,C.forest,a,132,24,2.4,1);R(x,'#a9af93',a,137,16,2.2,1)});R(x,C.forest,12,146,123,14,3);Tt(x,C.gold,`650 6.4px ${SAN}`,'Pesan sekarang',73.5,155.3,'center')});
  const s=G(box(1.55,1.75,.12,.05,mat(C.cream,{roughness:.5})),at(f,0,0,.063));
  s.add(at(sph(.12,C.honey),-.43,-.245,.14),at(lathe([[0,0],[.1,0],[.12,.05],[.1,.2],[.05,.24],[.05,.28],[0,.28]],C.moss),0,-.38,.14),at(box(.2,.24,.08,.03,C.terra),.43,-.245,.13));
  const aw=new T.Group(),n=8,w=1.72/n;for(let i=0;i<n;i++){const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(w,0);sh.lineTo(w,-.42);sh.absarc(w/2,-.42,w/2,0,-Math.PI,true);aw.add(at(ext(sh,.03,mat(i%2?C.cream:C.emerald,{roughness:.75}),.004),-.86+i*w,0,0))}
  s.add(at(aw,0,.98,.08,-.72),at(box(1.76,.07,.12,.03,gold()),0,.97,.06));
  const crate=G(box(.62,.34,.46,.02,mat('#8c7a55',{roughness:.8})),[[-.16,.06,C.leaf],[.05,.02,C.honey],[.18,-.08,C.terra],[-.05,-.1,C.honey],[.2,.12,C.leaf]].map(([a,b,c])=>at(sph(.12,c),a,.2,b)));
  return G(at(s,0,.9,0,-.03,-.34,0),at(crate,.72,.17,.86,0,-.5,0))},
 naskah(){
  const f=face(1.56,.99,(x,W,H)=>{R(x,'#1d2e20',0,0,W,H);x.strokeStyle=C.sage;x.lineWidth=.7;[34,66].forEach(y=>{x.beginPath();x.moveTo(6,y);x.lineTo(W-6,y);x.stroke()});[52,104].forEach(a=>{x.beginPath();x.moveTo(a,34);x.lineTo(a,66);x.stroke()});Tt(x,C.gold,`500 18px ${SER}`,'Resep Ibu',10,24);[['Adegan','3'],['Ambilan','1'],['Detik','30']].forEach((r,i)=>{Tt(x,C.sage,`500 6px ${SAN}`,r[0],10+i*52,43);Tt(x,C.cream,`500 17px ${SER}`,r[1],10+i*52,60)});Tt(x,C.sage,`500 6.5px ${SAN}`,'Buka dengan suara wajan',10,80);R(x,C.gold,10,87,70,1.4)});
  const strip=()=>{const g=G(box(1.62,.17,.1,.02,mat(C.cream,{roughness:.5})));for(let i=0;i<4;i++){const s=new T.Shape(),a=-.74+i*.38;s.moveTo(a,-.083);s.lineTo(a+.18,-.083);s.lineTo(a+.26,.083);s.lineTo(a+.08,.083);g.add(at(ext(s,.002,mat('#1d2e20'),0),0,0,.051))}return g};
  const cl=G(box(1.62,1.05,.1,.03,mat('#1d2e20',{roughness:.5})),at(f,0,0,.052),at(strip(),0,.62,0),at(G(at(strip(),.81,.09,0)),-.81,.71,0,0,0,.36),at(cyl(.05,.05,.13,gold()),-.74,.66,0,Math.PI/2));
  const pts=[];for(let i=0;i<=80;i++){const t=i/80;pts.push(t<.6?[-.6+t*2,.004]:[.6+.17*Math.sin((t-.6)*14),.174-.17*Math.cos((t-.6)*14)])}
  const sh=new T.Shape();pts.forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));[...pts].reverse().forEach(p=>sh.lineTo(p[0],p[1]+.012));
  const paper=G(ext(sh,.85,mat(C.paper,{side:T.DoubleSide,roughness:.85}),0));for(let i=0;i<6;i++)paper.add(at(M(new T.PlaneGeometry(.045,.62-(i%3)*.15),mat(i?'#a9b498':C.terra)),-.42+i*.15,.02,.42+(i%3)*.07,-Math.PI/2));
  return G(at(cl,.05,.6,.05,-.12,-.3,0,1.02),at(paper,-.3,0,.62,0,.32,0))},
 kedai(){
  const sun=(x,cx,cy,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,cy,r,Math.PI,0);x.fill();for(let i=0;i<3;i++)R(x,c,cx-r+i*r*.24,cy+r*(.13+.24*i),2*r-i*r*.48,r*.11,0)};
  const bf=face(.96,1.4,(x,W,H)=>{R(x,'#356848',0,0,W,H);sun(x,48,62,20,C.gold);Tt(x,C.gold,`500 14px ${SER}`,'Kedai Pagi',48,98,'center')},{roughness:.85});
  const bg=G(box(.98,1.42,.52,.02,mat('#356848',{roughness:.85})),at(bf,0,0,.2615),at(tor(.2,.018,gold(),Math.PI),0,.7,.1));
  const lid=mat('#26382a',{roughness:.45});
  const wrapT=tex(220,44,(x,W,H)=>{R(x,C.terra,0,0,W,H);for(let i=0;i<4;i++)sun(x,27+i*55,24,11,C.cream)},1600);
  const cup=G(lathe([[0,0],[.27,0],[.36,.82],[.345,.82],[.26,.03],[0,.03]],mat(C.cream,{side:T.DoubleSide,roughness:.6})),at(cyl(.385,.385,.07,lid),0,.85,0),at(cyl(.33,.35,.07,lid),0,.91,0),at(M(new T.CylinderGeometry(.349,.31,.4,96,1,true),mat('#fff',{map:wrapT,roughness:.8,side:T.DoubleSide})),0,.45,0,0,-.42,0));
  const kc=(c,g)=>G(box(.62,.02,.38,.008,mat(c,{roughness:.7})),at(face(.6,.36,(x,W,H)=>{R(x,c,0,0,W,H);sun(x,30,19,8,g)}),0,.0115,0,-Math.PI/2));
  return G(at(bg,-.38,.72,-.15,0,.26,0),at(cup,.55,0,.42),at(kc(C.cream,C.forest),-.3,.012,.78,0,.35,0),at(kc(C.gold,C.forest),-.1,.034,.92,0,-.15,0))},
 dongeng(){
  const cr=G([[.2,.25,.6,.13],[-.28,-.05,.62,.1],[.12,-.3,.6,.075],[-.12,.4,.55,.07],[.42,-.05,.54,.06]].map(([x,y,z,r])=>{const v=new T.Vector3(x,y,z).normalize();const t=tor(r,.018,mat('#d9c67d',{roughness:.8}));t.position.copy(v.clone().multiplyScalar(.665));t.lookAt(v.clone().multiplyScalar(3));return t}));
  const hp=G(tor(.8,.055,mat(C.emerald,{roughness:.4}),Math.PI),at(tor(.8,.075,mat('#356848',{roughness:.45}),Math.PI*.5),0,0,0,0,0,Math.PI*.25));
  for(const s of[-1,1])hp.add(at(cyl(.27,.27,.17,mat(C.cream,{roughness:.4})),s*.83,-.02,0,0,0,Math.PI/2),at(cyl(.24,.21,.14,mat('#24462f',{roughness:.8})),s*.7,-.02,0,0,0,Math.PI/2*s),at(cyl(.13,.13,.03,gold()),s*.925,-.02,0,0,0,Math.PI/2));
  const star=r=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,q=i%2?r*.5:r;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.closePath();return ext(s,.06,gold(),.02)};
  return G(at(G(sph(.68,mat('#ead99a',{roughness:.8})),cr,hp),0,1.18,0,-.05,-.32,.1),at(box(1.5,.18,1.02,.03,C.emerald),0,.09,0,0,.12),at(box(1.28,.16,.9,.03,C.terra),.04,.265,0,0,-.1),at(box(1.05,.15,.8,.03,C.cream),-.02,.42,0,0,.06),at(star(.17),.98,.17,.62,-.2,-.3,.2),at(star(.11),-.95,.12,.75,-.2,.3,-.1))},
 dapur(){
  const f=face(1.62,1.18,(x,W,H)=>{R(x,C.paper,0,0,W,H);Tt(x,C.forest,`500 15px ${SER}`,'Menu sepekan',10,22);const D=['Sen','Sel','Rab','Kam','Jum','Sab'],mk=['Sop','Pepes','Tumis','Soto','Pecel','Bakmi'];D.forEach((d,i)=>{const a=10+(i%3)*48.5,b=32+Math.floor(i/3)*41;R(x,[C.gold,'#cfd9bd','#e3b79d','#cfd9bd','#e3b79d',C.gold][i],a,b,45,37,3);Tt(x,C.forest,`650 6px ${SAN}`,d,a+5,b+10);Tt(x,C.forest,`500 11px ${SER}`,mk[i],a+5,b+29)})});
  const p=G(box(1.7,1.28,.05,.02,C.paper),at(f,0,-.03,.027),at(box(1.72,.12,.08,.02,C.emerald),0,.62,.01),[...Array(9)].map((_,i)=>at(tor(.06,.012,gold()),-.68+i*.17,.68,0,0,Math.PI/2)));
  const cal=G(at(p,0,.66,.12,-.24),at(box(1.7,1.28,.04,.02,C.emerald),0,.66,-.24,.2));
  const lf=()=>ext(leafShape(.2,.07),.004,C.leaf,.003);
  const cit=(c,r)=>{const s=sph(r,mat(c,{roughness:.45}));s.scale.y=.92;return G(s,at(cyl(.012,.016,.09,'#5b5238',12),0,r*.95,0),at(lf(),0,r*.95,0,.5,0,-1.2))};
  const pear=G(lathe([[0,0],[.14,.01],[.23,.12],[.23,.26],[.15,.42],[.09,.54],[.05,.6],[0,.61]],mat('#9fae55',{roughness:.45})),at(cyl(.012,.016,.12,'#5b5238',12),0,.65,0,0,0,.2));
  return G(at(cal,-.05,0,-.1,0,-.26,0,1.02),at(cit(C.honey,.2),.52,.185,.82),at(cit(C.terra,.16),.13,.148,.98),at(pear,.94,0,.62))},
 balas(){
  const mk=(w,h,bg,ink,rows,flip)=>{const d=flip?1:-1,tl=new T.Shape();tl.moveTo(d*(w/2-.44),-h/2+.1);tl.lineTo(d*(w/2-.13),-h/2-.17);tl.lineTo(d*(w/2-.13),-h/2+.12);const m=mat(bg,{roughness:.42});
   const gg=new T.ShapeGeometry(rr(w-.02,h-.02,.19),30),uv=gg.attributes.uv,p=gg.attributes.position;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+w/2)/w,(p.getY(i)+h/2)/h);
   const t=tex(w*100,h*100,(x,W,H)=>{R(x,bg,0,0,W,H);rows.forEach((r,i)=>Tt(x,ink,`600 13px ${SAN}`,r,14,H/2+4.5+(i-(rows.length-1)/2)*17))});
   return G(ext(rr(w,h,.2),.2,m,.035),at(ext(tl,.19,m,.035),0,0,.005),at(M(gg,mat('#fff',{map:t,roughness:.42})),0,0,.2365))};
  return G(at(mk(1.4,.5,C.sage,C.forest,['Kak, masih ada?'],false),-.3,1.76,-.1,0,.16,.03),at(mk(1.62,.68,C.gold,C.forest,['Masih, Kak. Mau','warna apa?'],true),.18,1.02,.05,0,-.18,-.02),at(mk(1.0,.46,C.terra,C.cream,['Hijau ya'],false),-.42,.43,.32,0,.24,0))},
 halaman(){
  const g=G(box(1.5,2.05,.09,.03,mat(C.cream,{roughness:.6})));const add=(o,x,y,z)=>g.add(at(o,x,y,z));
  add(box(1.34,.62,.1,.03,mat('#356848',{roughness:.6})),0,.62,.13);add(face(1.28,.56,(x,W,H)=>{R(x,'#356848',0,0,W,H);Tt(x,C.gold,`500 17px ${SER}`,'Kursi rotan',8,24);Tt(x,C.gold,`500 17px ${SER}`,'buatan Jepara',8,42)},{roughness:.6}),0,.62,.1815);
  const arch=new T.Shape();arch.moveTo(-.19,-.25);arch.lineTo(.19,-.25);arch.absarc(0,.08,.19,0,Math.PI);
  [C.gold,C.terra,C.leaf].forEach((c,i)=>add(ext(arch,.09+.05*i,mat(c),.012),-.46+i*.46,-.05,.05));
  add(box(1.34,.07,.05,.02,mat('#b9bfa3')),0,-.45,.07);add(box(.95,.07,.05,.02,mat('#b9bfa3')),-.195,-.57,.07);add(box(.62,.17,.12,.05,gold()),-.36,-.78,.1);
  const wd=()=>mat('#8c7a55',{roughness:.7});const leg=(x,z,rz,rx)=>at(cyl(.028,.028,2.6,wd()),x,1.2,z,rx,0,rz);
  return G(at(g,.05,1.22,0,-.1,-.42,0),at(G(leg(-.5,-.08,-.12,0),leg(.5,-.08,.12,0),leg(0,-.5,0,.3),at(box(1.45,.06,.24,.02,wd()),0,.17,.06)),.05,0,-.05,-.03,-.42,0),at(box(.36,.36,.36,.03,mat('#356848')),-.86,.18,.75,0,.4,0),at(cyl(.15,.15,.3,mat(C.gold)),-.45,.15,1.02))},
 ikon(){
  const g=new T.Group();const bgs=[C.emerald,C.cream,C.gold,C.terra,'#356848',C.cream,C.sage,C.gold,C.emerald];const lf=(l,w)=>ext(leafShape(l,w),.02,C.leaf,.005);
  const D=[()=>G(M(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(-.13,.14,0),new T.Vector3(.12,.12,0),new T.Vector3(.13,-.16,0)),40,.045,16),C.terra),at(sph(.045,C.terra),.13,-.16,0),at(sph(.052,C.leaf),-.14,.14,0)),
   ()=>{const s=sph(.13,C.honey);s.scale.set(.85,1.12,.7);return G(s)},
   ()=>{const s=sph(.15,'#4d7560');s.scale.set(1,.55,.5);const t=new T.Shape();t.moveTo(0,0);t.lineTo(.13,.11);t.lineTo(.13,-.11);return G(s,at(ext(t,.03,'#4d7560',.01),.1,0,-.01),at(sph(.018,C.cream),-.09,.02,.065))},
   ()=>G(at(ext(leafShape(.36,.17),.04,C.sage,.015),0,-.18,0),at(box(.012,.3,.02,.005,C.moss),0,-.02,.06)),
   ()=>G(sph(.14,C.honey),at(lf(.12,.05),.01,.13,.02,0,0,-.8)),
   ()=>G(lathe([[0,-.12],[.12,-.12],[.17,.05],[.15,.05],[.1,-.1],[0,-.1]],mat('#8c7a55',{side:T.DoubleSide})),at(tor(.13,.014,'#8c7a55',Math.PI),0,.04,0)),
   ()=>G(at(cyl(.075,.012,.3,mat('#c97a3e')),0,-.03,0),at(lf(.13,.05),0,.11,0,0,0,.35),at(lf(.13,.05),0,.11,0,0,0,-.35)),
   ()=>G(cyl(.15,.15,.05,C.cream).rotateX(Math.PI/2),at(box(.014,.11,.02,.004,C.terra),.03,.03,.04,0,0,-.6),at(box(.24,.04,.08,.015,C.emerald),0,.18,0),at(box(.2,.05,.1,.02,C.emerald),0,-.17,0)),
   ()=>G(box(.25,.24,.1,.03,C.gold),at(tor(.07,.013,C.gold,Math.PI),0,.12,0))];
  D.forEach((f,i)=>g.add(at(G(box(.54,.54,.12,.07,bgs[i]),at(f(),0,0,.14)),(i%3-1)*.6,(1-Math.floor(i/3))*.6,(i%2)*.07)));
  return G(at(g,0,1.08,0,-.14,-.34,0),at(box(2.0,.12,.6,.03,C.emerald),0,.07,.02,0,-.34,0))},
 slide(){
  const draw=[(x,W,H)=>{R(x,C.gold,0,0,W,H);Tt(x,C.forest,`500 21px ${SER}`,'Satu slide,',12,40);Tt(x,C.forest,`italic 400 21px ${SER}`,'satu maksud',12,62);R(x,C.forest,12,76,30,2)},(x,W,H)=>{R(x,C.cream,0,0,W,H);[34,52,44,70].forEach((h,i)=>R(x,i==3?C.terra:'#7f9b75',18+i*34,88-h,24,h,2))},(x,W,H)=>{R(x,'#356848',0,0,W,H);x.fillStyle=C.sage;x.beginPath();x.arc(120,30,28,0,7);x.fill();x.fillStyle=C.gold;x.beginPath();x.moveTo(120,30);x.arc(120,30,28,-1.57,.7);x.fill()},(x,W,H)=>R(x,C.terra,0,0,W,H)];
  const g=new T.Group();draw.forEach((d,i)=>{const X=-.2+i*.17,Z=.55-i*.36,H=[.14,.4,.68,.95][i];g.add(at(G(box(1.66,1.04,.05,.03,[C.gold,C.cream,'#356848',C.terra][i]),at(face(1.62,1.0,d),0,0,.0265)),X,H+.52,Z,-.1,-.3,0),at(box(2.1,H,.44,.03,C.emerald),X+.02,H/2,Z,0,-.3,0))});
  return G(g,at(G(cyl(.03,.03,.95,mat(C.clay,{metalness:.4,roughness:.3})),at(sph(.05,C.terra),0,.49,0)),.72,.05,1.1,Math.PI/2,0,1.05))}
};
const skin=['#b98a66','#a87652','#c99a75','#9b6b49','#c08f69','#b58058'];
export const busts=[0,1,2,3,4,5].map(i=>()=>{
 const S=mat(skin[i],{roughness:.6}),g=new T.Group(),hair=()=>mat('#1e1a15',{roughness:.7,side:T.DoubleSide});
 const sh=lathe(new T.SplineCurve([[.74,0],[.8,.08],[.72,.36],[.5,.56],[.24,.66],[0,.68]].map(p=>new T.Vector2(...p))).getPoints(60).map(p=>[Math.max(0,p.x),p.y]),mat([C.terra,'#24462f',C.cream,C.gold,'#8fa886',C.clay][i],{roughness:.85}));sh.scale.z=.62;
 const hd=sph(.42,S);hd.scale.set(.9,1.08,.94);hd.position.set(0,1.24,.03);g.add(sh,hd,at(cyl(.17,.2,.34,S),0,.74,.02),at(sph(.055,S),0,1.2,.43));
 for(const s of[-1,1]){if(![0,4].includes(i))g.add(at(sph(.075,S),s*.38,1.22,.03));g.add(at(sph(.03,mat('#1b1712',{roughness:.2})),s*.145,1.27,.4));if(i==2||i==5)g.add(at(tor(.105,.013,gold()),s*.15,1.27,.43))}
 g.add(at(tor(.085,.012,mat('#6f3f2c'),Math.PI),0,1.1,.41,.25,0,Math.PI));
 const cap=(r,th,m,y,z,rx)=>{const c=M(new T.SphereGeometry(r,64,40,0,Math.PI*2,0,th),m);c.position.set(0,y,z);c.rotation.x=rx;c.scale.set(.93,1.08,1);return c};
 if(i==0||i==4){const m=mat(i?'#e6dcc0':C.gold,{roughness:.85,side:T.DoubleSide});const s=tor(.36,.13,m);s.scale.set(1,1.18,.9);s.position.set(0,1.23,.03);const b=sph(.5,m);b.scale.set(.93,1.05,.8);b.position.set(0,1.26,-.16);g.add(s,b,at(lathe([...new T.SplineCurve([[.3,.42],[.36,.3],[.52,.12],[.66,-.03]].map(p=>new T.Vector2(...p))).getPoints(40).map(p=>[p.x,p.y]),[.64,-.05],[.3,.1]],m),0,.52,.04))}
 if(i==1)g.add(cap(.45,1.45,hair(),1.28,-.01,-.42));
 if(i==2)g.add(cap(.46,1.55,hair(),1.27,-.02,-.45),at(sph(.2,hair()),0,1.78,-.12));
 if(i==3)for(let k=0;k<60;k++){const a=k*2.4,y=1-k/60*1.05,r=Math.sqrt(Math.max(0,1-y*y)),x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>.35&&y<.62)continue;g.add(at(sph(.13,hair()),x*.4,1.3+y*.42,z*.4-.02))}
 if(i==5){const p=cyl(.42,.44,.3,mat('#24462f',{roughness:.8}));p.position.set(0,1.62,-.03);p.rotation.x=-.08;p.scale.z=1.08;g.add(cap(.455,1.3,hair(),1.24,-.02,-.4),p)}
 g.rotation.y=[-.35,.3,-.25,.35,.28,-.3][i];return g});
export {T,box,cyl,sph,at,G,M,ext,rr,gold,sprig,coin,lathe,tor};

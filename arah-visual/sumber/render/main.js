import {T,C,mat,items,busts,box,at,G,M} from './scenes.js';
import {WebGLPathTracer,GradientEquirectTexture} from 'three-gpu-pathtracer';
const cyc=wall=>{const r=1.6,z=-2.4,W=40,P=[[14,0]];for(let i=0;i<=24;i++){const a=i/24*Math.PI/2;P.push([z+r-r*Math.sin(a),r-r*Math.cos(a)])}P.push([z,16]);
 const pos=[],uv=[],idx=[];P.forEach(([zz,y])=>{pos.push(-W,y,zz,W,y,zz);uv.push(0,0,1,0)});for(let i=0;i<P.length-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return M(g,mat(wall,{roughness:.95,side:T.DoubleSide}))};
const area=(c,i,w,h,p,t)=>{const l=new T.RectAreaLight(c,i,w,h);l.position.set(...p);l.lookAt(...t);return l};
const W={a:'#36694a',b:'#2a543b',c:'#417254'};
const thumb=(k,wall,cam={})=>()=>{const s=new T.Scene();s.add(cyc(wall),items[k]());
 s.add(area('#fff1d2',16,2.6,2.6,[-3.4,5.2,4.2],[0,.6,0]),area('#d8ecd8',1.5,4,4,[5,2.5,4],[0,.8,0]));
 return{scene:s,cam:{p:[.15,1.95,8.2],t:[0,.98,0],f:24,...cam}}};
const S={
 kas:thumb('kas',W.a,{p:[.1,3.6,7.6],t:[.12,.52,.1],f:26}),undangan:thumb('undangan',W.b,{p:[.1,2.7,8],t:[.05,.82,.1],f:24}),kamera:thumb('kamera',W.c,{t:[.22,.82,0],f:27}),lapak:thumb('lapak',W.b,{t:[.05,.98,0],f:23}),
 naskah:thumb('naskah',W.a,{p:[.1,2.3,8],t:[0,.72,0],f:22}),kedai:thumb('kedai',W.c,{t:[0,.78,0],f:21}),dongeng:thumb('dongeng',W.b,{t:[0,1,0]}),dapur:thumb('dapur',W.c,{t:[.08,.68,0],f:22.5}),
 balas:thumb('balas',W.b,{t:[-.02,1.1,0],f:23}),halaman:thumb('halaman',W.a,{t:[-.03,1.18,0],f:27}),ikon:thumb('ikon',W.a,{t:[0,1.02,0],f:23}),slide:thumb('slide',W.c,{t:[.08,.88,0]})};
S.v_naskah=thumb('naskah',W.b,{p:[1.6,2.2,7.4],t:[-.2,.78,0],f:20});S.v_lapak=thumb('lapak',W.a,{p:[-1.6,1.9,7.6],t:[.1,.98,0],f:19});S.v_balas=thumb('balas',W.c,{p:[1.4,1.6,7.8],t:[0,1.1,0],f:19});S.v_kas=thumb('kas',W.b,{p:[-1.2,4.4,6.4],t:[.1,.48,.15],f:17});
busts.forEach((b,i)=>S['k'+(i+1)]=()=>{const s=new T.Scene();s.add(cyc([W.b,W.c,W.a,W.b,W.a,W.c][i]),b(),area('#fff1d2',15,2.4,2.4,[-3,4.4,4],[0,1,0]),area('#d8ecd8',1.8,4,4,[5,2.5,4],[0,1,0]));return{scene:s,cam:{p:[0,1.35,7],t:[0,.98,0],f:17.5}}});
const stage=m=>()=>{const s=new T.Scene(),X=m?0:1.75,pm=()=>mat('#3a7350',{roughness:.9});s.add(cyc('#2c593c'));
 const add=(o,x,y,z,ry,sc)=>s.add(at(o,x,y,z,0,ry,0,sc)),pod=(w,h,d,x,z)=>s.add(at(box(w,h,d,.025,pm()),x,h/2,z));
 pod(2.7,1.5,2,X+.25,-.6);pod(1.55,.8,1.5,X-1.45,.55);pod(1.5,.42,1.5,X+1.75,.95);
 add(items.lapak(),X+.25,1.5,-.65,.02,.98);add(items.dongeng(),X-1.45,.8,.5,.15,.6);add(items.kedai(),X+1.75,.42,.9,-.25,.66);add(items.badankamera(),X+.15,.28,1.55,.25,.56);
 s.add(area('#fff0cf',26,2.6,2.6,[X-4.5,7,4.6],[X,1.2,0]),area('#d8ecd8',1.2,4,4,[X+6,3,5],[X,1,0]));
 return{scene:s,cam:m?{p:[0,2.6,13],t:[.12,1.62,0],f:29}:{p:[0,2.5,14],t:[0,1.7,0],f:20.5}}};
S.panggung=stage(false);S.panggung_m=stage(true);
const lemari=(cols,rows,list)=>()=>{const s=new T.Scene(),cw=2.7,ch=2.9,t=.16,d=1.9,Wt=cols*cw+t,Ht=rows*ch+t,wd=()=>mat('#2b573b',{roughness:.8});
 s.add(at(box(Wt+6,Ht+6,.1,.01,mat('#3a7350',{roughness:.95})),0,Ht/2,-d/2-.05));for(let r=0;r<=rows;r++)s.add(at(box(Wt,t,d,.012,wd()),0,r*ch+t/2,0));for(let c=0;c<=cols;c++)s.add(at(box(t,Ht,d,.012,wd()),-Wt/2+t/2+c*cw,Ht/2,0));
 list.forEach((k,i)=>{const c=i%cols,r=rows-1-Math.floor(i/cols),x=-Wt/2+t/2+cw*(c+.5),y=r*ch+t,o=items[k](),B=new T.Box3().setFromObject(o),z=B.getSize(new T.Vector3()),sc=Math.min(2.15/z.x,2.2/z.y,1.7/z.z,1.15);
  s.add(at(o,x-(B.max.x+B.min.x)/2*sc,y,-(B.max.z+B.min.z)/2*sc,0,0,0,sc));s.add(area('#ffe9b8',16,1.1,.35,[x,y+ch-t-.03,.62],[x,y+.6,-.15]))});
 s.add(area('#f3efd8',3.4,7,7,[-5,Ht+3,13],[0,Ht/2,0]));const f=11,dist=(Ht/2)/Math.tan(f*Math.PI/360)+d/2;return{scene:s,cam:{p:[0,Ht/2,dist],t:[0,Ht/2,0],f},aspect:Wt/Ht}};
S.rak=()=>{const s=new T.Scene(),cols=5,rows=3,cw=2.7,ch=2.62,t=.15,d=1.7,Wt=cols*cw+t,Ht=rows*ch+t,wd=()=>mat('#2b573b',{roughness:.8});
 s.add(at(box(Wt+6,Ht+6,.1,.01,mat('#3a7350',{roughness:.95})),0,Ht/2,-d/2-.05));
 const H=(c0,c1,r)=>{const w=(c1-c0)*cw+t;s.add(at(box(w,t,d,.012,wd()),-Wt/2+c0*cw+w/2,r*ch+t/2,0))},V=(c,r0,r1)=>{const h=(r1-r0)*ch+t;s.add(at(box(t,h,d,.012,wd()),-Wt/2+t/2+c*cw,r0*ch+h/2,0))};
 H(0,5,0);H(0,5,1);H(0,1,2);H(4,5,2);H(0,5,3);V(0,0,3);V(1,0,3);V(4,0,3);V(5,0,3);V(2,0,1);V(3,0,1);
 s.add(at(box(3*cw-t,2*ch-t,.5,.02,mat('#234a31',{roughness:.95})),0,2*ch+t/2,-d/2+.2));
 [['balas',0,2],['naskah',4,2],['lapak',0,1],['kedai',4,1],['kas',0,0],['dongeng',1,0],['kamera',2,0],['dapur',3,0],['ikon',4,0]].forEach(([k,c,r])=>{const x=-Wt/2+t/2+cw*(c+.5),y=r*ch+t,o=items[k](),B=new T.Box3().setFromObject(o),z=B.getSize(new T.Vector3()),sc=Math.min(2.15/z.x,2.0/z.y,1.55/z.z,1.15);
  s.add(at(o,x-(B.max.x+B.min.x)/2*sc,y,-(B.max.z+B.min.z)/2*sc,0,0,0,sc));s.add(area('#ffe9b8',15,1.1,.35,[x,y+ch-t-.03,.55],[x,y+.6,-.15]))});
 s.add(area('#ffeec8',5,5,.4,[0,3*ch-.05,.6],[0,1.6*ch,-.6]),area('#f3efd8',3.2,8,8,[-5,Ht+3,13],[0,Ht/2,0]));const f=11,dist=(Ht/2)/Math.tan(f*Math.PI/360)+d/2;return{scene:s,cam:{p:[0,Ht/2,dist],t:[0,Ht/2,0],f},aspect:Wt/Ht}};
S.lemari=lemari(4,2,['kas','kamera','lapak','balas','kedai','dongeng','dapur','ikon']);S.lemari_m=lemari(2,3,['kas','lapak','kedai','dongeng','kamera','ikon']);
for(const k of['kamera','kedai','dongeng','lapak'])S['x_'+k]=()=>{const r=thumb(k,W.a)();r.scene.remove(r.scene.children[0]);r.alpha=true;r.cam.f=20;return r};
const cut=(o,f,y=0)=>()=>{const s=new T.Scene();s.add(o(),area('#fff1d2',15,2.6,2.6,[-3.4,4.2,4.2],[0,0,0]),area('#d8ecd8',2.5,4,4,[5,1.5,4],[0,0,0]));return{scene:s,alpha:true,cam:{p:[0,.6+y,8],t:[0,y,0],f}}};S.x_bulan=cut(()=>{const o=items.dongeng().children[0];o.position.set(0,-.12,0);return o},14.5);S.x_gelas=cut(()=>{const o=items.kedai().children[1];at(o,0,-.52,0,.1,0,-.12);return o},9.5);S.x_lapak=cut(()=>{const o=items.lapak().children[0];at(o,0,0,0,.02,-.42,0);return o},17.5);S.x_kam=()=>{const s=new T.Scene();s.add(at(items.badankamera(),0,0,0,.05,-.5,.06),area('#fff1d2',16,2.6,2.6,[-3.4,4.2,4.2],[0,0,0]),area('#d8ecd8',2.5,4,4,[5,1.5,4],[0,0,0]));return{scene:s,alpha:true,cam:{p:[0,.6,8],t:[0,.04,0],f:14}}};
window.names=Object.keys(S);
window.shot=async(name,w,h,n)=>{const{scene,cam,alpha,aspect}=S[name]();if(aspect)h=Math.round(w/aspect);const r=window._r||=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true});r.setSize(w,h,false);r.toneMapping=T.AgXToneMapping;r.toneMappingExposure=window.EXP||1.25;
 const c=new T.PerspectiveCamera(cam.f,w/h,.1,200);c.position.set(...cam.p);c.lookAt(...cam.t);c.updateMatrixWorld();
 const env=new GradientEquirectTexture();env.topColor.set('#dfe9d6');env.bottomColor.set('#33503c');env.update();scene.environment=env;scene.environmentIntensity=alpha?.75:.42;scene.background=alpha?null:new T.Color('#1c3d28');scene.updateMatrixWorld(true);
 const p=window._p||=new WebGLPathTracer(r);const tl=Math.max(2,Math.ceil(Math.sqrt(w*h/40000)));p.tiles.set(tl,tl);p.bounces=5;p.filterGlossyFactor=.6;p.renderToCanvas=true;p.minSamples=1;p.fadeDuration=0;p.renderDelay=0;p.dynamicLowRes=false;p.rasterizeScene=false;p.setScene(scene,c);const t0=performance.now();let last=0,t1=0;
 while(p.samples<n){p.renderSample();if(p.samples>=1&&!t1){t1=performance.now()-t0;window.T1=t1}r.getContext().finish();if(performance.now()-last>30){await new Promise(q=>setTimeout(q,0));last=performance.now()}}
 const bf=new Float32Array(4*4);r.readRenderTargetPixels(p.target,w>>1,h>>1,2,2,bf);const u=r.domElement.toDataURL('image/png'),dt=performance.now()-t0,g=r.getContext(),info=g.getParameter(37446);return{u,dt,h,ok:bf.some(v=>v>0)||alpha,px:[...bf].slice(0,4).join(),lost:r.getContext().isContextLost()}};
window.ready=Promise.all(['500 20px "Newsreader Variable"','italic 400 20px "Newsreader Variable"','600 20px "Figtree Variable"'].map(f=>document.fonts.load(f)));

/* posing.js: how the bird sits, pedals and flaps */
/* ---------- posing ---------- */
const ik=(a,b,l1,l2,pole,o)=>{tmp.copy(b).sub(a);const d=min(tmp.length(),l1+l2-.001);tmp.normalize();const k=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(max(0,l1*l1-k*k));tm2.copy(pole).addScaledVector(tmp,-pole.dot(tmp)).normalize();return o.copy(a).addScaledVector(tmp,k).addScaledVector(tm2,h)};
const a1=V(),a2=V(),a3=V(),a4=V(),tail2=V(),root=V(),dir=V(),nor=V(),grip=V(),A=[],B=[];
let sc=0,tick=0;const pose=(dt,wet)=>{
 const c=S.crank,air=S.spread;
 crank.rotation.z=-c;rear.rotation.z=-S.wh*WR/bk.rr;fw.rotation.z=-S.wh*WR/bk.fr;cog.rotation.z=-S.wh;if(chain)chain(c*RC);for(const g of curls)g.visible=air<.35;const ae=max(S.aero,bk.ae);
 const bl=ss(1.4,3.4,abs(S.ws));smear.opacity=bl;for(const w of[rear,fw]){w.blur.visible=bl>.01;w.sp.visible=w.bd.visible=bl<.6}const own=hatSel!='auto';for(const k in HATS)HATS[k].visible=k===hatSel;hat.visible=!own&&U.uRain.value>.12;hat.scale.setScalar(ss(.12,.3,U.uRain.value)*1.0+.001);wool.visible=hatSel=='Bobble hat'||(!own&&SV[5]>.4&&!hat.visible);wool.scale.setScalar(own?1:ss(.4,.7,SV[5])+.001);
 front.quaternion.setFromAxisAngle(axis,S.steer);front.updateMatrix();
 /* body rocks over the pedals; the head stays level, as birds' heads do */
 const bob=S.pw*sin(c*2)*.006*(1+S.aero),rock=sin(c)*.035*(1-air*.6);
 P.position.set(SD[0]+S.aero*.02-S.wl*.03,SD[1]+max(0,bob)+S.bump*.4-S.chg*.075,sin(c)*.008-S.ln*.03);P.rotation.set(rock-S.ln*.28,0,(still?0:clamp(S.ac*.016,-.15,.05))-S.chg*.1-S.wl*.22+-ae*.06+air*.03-(bk.lean||0)*(1-air));P.updateMatrix();
 for(let i=0;i<SP.length;i++)for(let k=0;k<5;k++)spine[i][k]=mix(SP[i][k],SA[i][k],ae);
 for(let i=5;i<SP.length;i++){const w=(i-4)/7;spine[i][1]-=(max(0,bob)+S.bump*.4)*w;spine[i][0]+=sin(S.t*.9)*.006*w}
 const gu=S.gulp;const lump=gu>0?u=>1+.75*exp(-(((u-gu)/.55)**2)):null;bodyG.shape(spine,u=>(lump?lump(u):1)*(1-.075*ss(3.95,4.35,u)));if(tick++%2==0||wet)preen(lump);
 for(let i=0;i<11;i++){const f=(i-5)/5;root.set(-.39,.172-abs(f)*.006,f*.03);dir.set(-1,.1+air*.05-abs(f)*.1+sin(c*2)*.03,f*(.35+air*.45));nor.set(.1,1,f*.25);lay(tailF,i,root,dir,nor,.2-abs(f)*.02,.055)}tailF.instanceMatrix.needsUpdate=true;
 const e=spine[10];head.position.set(e[0],e[1],0);head.rotation.set(-rock-S.ln*.45,S.yaw,-.2+ae*.12-S.mouth*-.32+sin(S.t*1.3)*.015-P.rotation.z-S.wl*.7,'YZX');head.updateMatrix();
 for(let i=0;i<9;i++){const f=(i-4)/4;root.set(-.045-abs(f)*.004,.03-abs(f)*.006,f*.018);dir.set(-1,.25-i%3*.22+sin(S.t*9+i)*.05*(1+S.v*.08),f*.35);nor.set(0,1,f*.3);lay(crest,i,root,dir,nor,.085+.025*(i%3),.012)}crest.visible=!!bird.crest&&!hat.visible&&!wool.visible&&!HATS[hatSel];crest.instanceMatrix.needsUpdate=true;
 upper.rotation.z=S.mouth*.14;lower.rotation.z=-S.mouth*.6+.012;
 const jig=sin(c*2+.6)*.1+S.bump*4+sin(S.t*11)*.03*min(1,S.v/9);for(let i=0;i<pouchPts.length;i++){pouchL[i][3]=pouchPts[i][3]*(1+jig*(1-S.aero*.4)+S.mouth*.55-S.aero*.22);pouchL[i][4]=pouchPts[i][4]*(1+S.mouth*.45)}if(pouch.visible)pouchG.shape(pouchL);
 const bk1=S.blink<.14?sin(S.blink/.14*PI):0;lids.forEach(l=>{l.rotation.x=l.userData.s*mix(-.62,1.05,bk1)});
 /* legs */
 ped.forEach((p,i)=>{const s=p.s,g=legs[i],an=-c+(s>0?-PI/2:PI/2);const px=BB[0]+cos(an)*CR,py=BB[1]+sin(an)*CR;p.g.position.set(px,py,s*.128);if(bk.fd)p.g.position.sub(HB).applyMatrix4(front.matrix);const Px=p.g.position.x,Py=p.g.position.y,Pz=p.g.position.z;const til=sin(an-.5)*.22-.05;p.g.rotation.z=til;
  a1.set(.035,.105,s*.095).applyMatrix4(P.matrix);a2.set(Px-.045*cos(til)-.012*sin(til),Py-.045*sin(til)+.03,Pz);a3.set(-1,.1,s*.22);ik(a1,a2,.42*bk.leg,.29*bk.leg,a3,a4);span(g.tib,a1,a4);span(g.tar,a4,a2);g.kn.position.copy(a4);g.kn.scale.set(1.1,1.15,.9);g.hl.position.copy(a2);g.hl.scale.set(1.35,.85,1);g.hip.position.copy(a1);root.copy(a1).lerp(a4,.62);span(g.tr,a1,root);g.f.position.set(a2.x,a2.y-.018,a2.z);g.f.rotation.z=til});
 /* wings: on the grips, or spread and beating */
 let n=0;const fl=S.flap,am=S.beat*air;
 for(const w of arms){const s=w.s;w.S.set(.13,.32,s*.125).applyMatrix4(P.matrix);grip.set(GRIP[0]+.015,GRIP[1]+.018,s*(GRIP[2]-.007)).sub(HB).applyMatrix4(front.matrix);
  const u1=.24+.5*sin(fl)*am,u2=.1+.62*sin(fl-.55)*am,u3=-.05+.8*sin(fl-1.1)*am,L1=mix(bk.al,.36,air),L2=mix(bk.al,.42,air);
  a3.set(-.65,-.5,s*.7);ik(w.S,grip,L1,L2,a3,a4);
  w.E.copy(w.S).add(tmp.set(.02,sin(u1)*L1,s*cos(u1)*L1));w.W.copy(w.E).add(tmp.set(.07,sin(u2)*L2,s*cos(u2)*L2));w.H.copy(w.W).add(tmp.set(-.07,sin(u3)*.27,s*cos(u3)*.27));
  w.E.lerp(a4,1-air);w.W.lerp(grip,1-air);a1.copy(grip).add(tmp.set(.055,.004,-s*.012));w.H.lerp(a1,1-air);
  w.Q[0].set(.12,.29,s*.05).applyMatrix4(P.matrix);w.Q[1].copy(w.S);w.Q[2].copy(w.E);w.Q[3].copy(w.W);w.Q[4].copy(w.H);armSkin(w,air,u1,u2,u3);tail2.set(-.36,.1,s*.2).applyMatrix4(P.matrix);
  const quill=(t,lenO,lenF,wd,back,lift,cc,k)=>{/* t 0..1 shoulder-elbow-wrist, 1..2 hand */
   if(t<.45)root.lerpVectors(w.S,w.E,t/.45);else if(t<=1)root.lerpVectors(w.E,w.W,(t-.45)/.55);else root.lerpVectors(w.W,w.H,t-1);
   const f=max(0,t-1),u=t<.45?u1:t<1?u2:u3,fan=f*1.28+.05*(t-.5);
   dir.set(-cos(fan),sin(u)*sin(fan),s*cos(u)*sin(fan));nor.set(0,cos(u),-s*sin(u));
   a1.copy(tail2).sub(root);a2.set(-.05,.3,s);dir.lerp(a1.normalize(),1-air).normalize();nor.lerp(a2.normalize(),1-air).normalize();
   const th=t<1?mix(.062,.027,t):mix(.027,.008,min(1,t-1));root.addScaledVector(nor,lift*th+(k%2)*.0016+k*.0009).addScaledVector(dir,-back);
   lay(flight,n,root,dir,nor,mix(lenF,lenO,air),wd);if(!flight.ok)flight.setColorAt(n,cc);n++};
  for(let i=0;i<10;i++)quill(1+i/9,.5+.1*sin(i/9*PI),.27-i*.012,.078,0,-.05,BWc[0],i);
  for(let i=0;i<16;i++){const t=i/15;quill(.04+t*.96,.37+.05*t,mix(.45,.27,t),.084,0,.05,i<3?BWc[2]:BWc[1],i)}
  for(let i=0;i<16;i++){const t=i/15;quill(.0+t*1.06,.27,mix(.37,.21,t),.088,.02,.62,BWc[2],i)}
  for(let i=0;i<14;i++){const t=i/13;quill(t*1.4,.17,mix(.25,.15,t),.085,.035,1,BWc[3],i)}
  for(let i=0;i<14;i++){const t=i/13;quill(t*1.5,.1,mix(.15,.1,t),.08,.05*(1-t*.5),1.02,BWc[3],i)}
  for(let i=0;i<14;i++){const t=i/13;quill(.02+t*1.1,.25,.16,.088,.02,mix(.0,-.6,air),BWc[2],i)}
  for(let i=0;i<12;i++){const t=i/11;quill(t*1.35,.15,.1,.085,.035,mix(.0,-1.02,air),BWc[3],i)}}
 flight.ok=1;flight.instanceMatrix.needsUpdate=true;if(flight.instanceColor)flight.instanceColor.needsUpdate=true;
 /* scarf */
 wraps.forEach((o,i)=>{const u=6.15+i*.27;sample(spine,u,A);sample(spine,u+.03,B);o.position.set(A[0],A[1],0);dir.set(B[0]-A[0],B[1]-A[1],0).normalize();o.quaternion.setFromUnitVectors(Zv,dir);const r=A[4]*mix(1.06,.92,ss(.06,.1,A[4]));o.scale.set(r,r,min(r*1.5,.085))});
 sample(spine,6.3,A);sc=min(sc+dt,.045);const h=1/90,steps=wet?40:floor(sc/h);if(!wet)sc-=steps*h;
 for(const r of scarf){for(let z=0;z<steps&&h>0;z++){const wv=2.2+S.v*1.15;for(let i=1;i<NS;i++){const p=r.p[i],o=r.o[i],vx=(p.x-o.x)*.94,vy=(p.y-o.y)*.94,vz=(p.z-o.z)*.94;o.copy(p);const ph=S.t*(5+S.v*.5)-i*.62+r.k*1.7;p.x+=vx-wv*2.1*h*h*1.6;p.y+=vy+(-3.2+sin(ph)*wv*.9+wv*.14)*h*h;p.z+=vz+(cos(ph*.83)*wv*.8+(r.k?.7:-.4))*h*h}
   r.p[0].set(A[0]-A[4]*.95,A[1]-r.k*.018,(r.k?1:-1)*.012).applyMatrix4(P.matrix);r.o[0].copy(r.p[0]);
   for(let it=0;it<5;it++)for(let i=1;i<NS;i++){const a=r.p[i-1],b=r.p[i];tmp.copy(b).sub(a);const l=tmp.length()||1,df=(l-.034)/l;if(i>1){a.addScaledVector(tmp,df*.5);b.addScaledVector(tmp,-df*.5)}else b.addScaledVector(tmp,-df)}}
  const p=r.g.attributes.position;for(let i=0;i<NS;i++){const t=S.t*3-i*.35+r.k,wd=.026+.012*i/NS;tm2.set(0,cos(sin(t)*.7+.5),sin(sin(t)*.7+.5)).multiplyScalar(wd);const a=r.p[i];for(const b of[i*4-2,i*4])if(b>=0&&b<p.count){p.setXYZ(b,a.x+tm2.x,a.y+tm2.y,a.z+tm2.z);p.setXYZ(b+1,a.x-tm2.x,a.y-tm2.y,a.z-tm2.z)}}p.needsUpdate=true;r.g.computeVertexNormals()}
};


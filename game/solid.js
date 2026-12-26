/* solid.js: what is solid, crashes, sheep, flock and tricks */
/* ---------- what is solid ---------- */
let nigh=[],isleP=null;const ray=new T.Raycaster(),down=V(0,-1,0);
const NAME={tree:'A tree. It did not move.',rock:'Solid rock.',house:'Somebody lives there.',pole:'A telegraph pole.',stone:'A milestone, the hard way.',wall:'The wall held.',hill:'Too steep to ride.',cliff:'The cliff is too steep. Sprint to fly over it.',boat:'Mind the boat.',light:'The lighthouse was hard to miss.',mill:'The windmill wins.',bale:'Hay. Softer than a tree.',bench:'Bench taken.',stall:'That was a market stall.',sign:'It did warn you.'};
/* everything within reach this instant, islands included */
const gather=(X,Z)=>{nigh=[];const id=floor(X/LEN);for(const c of chunks)if(abs(c.id-id)<2)for(const o of c.sol)if(abs(o.x-X)<o.r+7&&abs(o.z-Z)<o.r+7)nigh.push(o);
 for(const s of stones)if(!LV&&s.n>=0){const p=s.g.position;if(abs(p.x-X)<5)nigh.push({k:'stone',x:p.x,z:p.z,r:.2,y0:p.y-1,y1:p.y+.62})}
 if(LV)for(const o of Race.near())if(abs(o.x-X)<o.r+4&&abs(o.z-Z)<o.r+4)nigh.push(o);
 isleP=null;if(!LV&&S.lat<-34)for(const i of isles){const p=i.g.position,dx=X-p.x,dz=Z-p.z;if(i.boat){if(abs(dx)<9&&abs(dz)<9)nigh.push({k:'boat',x:p.x,z:p.z,r:2,y0:-2,y1:6})}
  else{const h=topAt(i.hg,dx,dz);for(const o of i.sol)if(abs(o.x-dx)<6+(o.r||0)&&abs(o.z-dz)<6+(o.r||0))nigh.push({...o,x:p.x+o.x,z:p.z+o.z});if(i.n==2)nigh.push({k:'light',x:p.x,z:p.z,r:2.7,y0:0,y1:lhTop+1});if(h>-90){const e=.6,q1=(a,b)=>{const v=topAt(i.hg,dx+a,dz+b);return v<-90?h:v};isleP={h,gx:(q1(e,0)-q1(-e,0))/e/2,gz:(q1(0,e)-q1(0,-e))/e/2,X,Z}}}}};
const roof=(o,u,w)=>o.ye+(o.yr-o.ye)*(1-min(1,abs(w)/o.hz));
/* height of whatever holds you up here: ground, island, low rock, or a rock or roof you are already above */
const cragY=(o,dx,dz)=>{const y=topAt(o.hg,(dx*o.ca-dz*o.sa)/o.sx,(dx*o.sa+dz*o.ca)/o.sz);return y<-90?-99:o.y+y*o.sy};
const hold=(X,Z,Y)=>{let h=terra(X,Z);if(isleP)h=max(h,isleP.h+isleP.gx*(X-isleP.X)+isleP.gz*(Z-isleP.Z));for(const o of nigh){const dx=X-o.x,dz=Z-o.z;if(o.k=='rock'){const t=(dx*dx+dz*dz)/(o.r*o.r);if(t<1){const y=h+(o.y1-h)*(1-t*t);if(y>h&&(o.y1-h<.42||Y>y-.35))h=y}}else if(o.k=='crag'){const y=cragY(o,dx,dz);if(y>h)h=y}else if(o.k=='deck'){if(abs(dx)<o.hx&&abs(dz)<o.hz&&Y>o.dy-.9)h=max(h,o.dy)}else if(o.k=='house'){const u=dx*o.ca-dz*o.sa,w=dx*o.sa+dz*o.ca;if(abs(u)<o.hx&&abs(w)<o.hz){const y=roof(o,u,w);if(Y>y-.6)h=max(h,y)}}}return LV?Race.hold(X,Z,Y,h):h};
const crash=(k,hit,quiet)=>{if(S.t-S.hitT<.45)return;S.hitT=S.t;S.v=-min(3.6,.5+hit*.24);S.jolt=min(1,.25+hit/12);S.bumpV=-.8;if(S.air)S.vy=min(S.vy,-.5);puff(130,.22,.9);if(on&&ac)tone(620,.03,.28,.09,'sawtooth',240);if(!still){const p=world.position;for(let i=0;i<min(46,hit*4);i++)emit(p.x+R1(.3),p.y+.9+R1(.3),p.z+R1(.3),R1(2.4),Math.random()*2.4,R1(2.4),1.5+Math.random(),.012+Math.random()*.014,'#fffaf3',1.3)}if(!quiet)shout(NAME[k]||'Bump.',2.6)};
/* push the bike out of solid things; a square hit throws it back, a glancing one slides it along */
const bump=(X,Z,Y,fx,fz)=>{for(const o of nigh){if(o.k=='crag'||o.k=='deck'||Y>o.y1-.05||Y+1.55<o.y0)continue;const soft=o.k=='bush'||o.k=='crown';for(const a of[.62,0,-.5]){const px=X+a*fx,pz=Z+a*fz;let dx=px-o.x,dz=pz-o.z,nx,nz,pen;const R0=a?.2:.3;
   if(o.k=='house'){const u=dx*o.ca-dz*o.sa,w=dx*o.sa+dz*o.ca;if(Y>roof(o,clamp(u,-o.hx,o.hx),w)-.6)continue;const du=o.hx+R0-abs(u),dw=o.hz+R0-abs(w);if(du<=0||dw<=0)continue;let nu=0,nw=0;if(du<dw){nu=u<0?-1:1;pen=du}else{nw=w<0?-1:1;pen=dw}nx=nu*o.ca+nw*o.sa;nz=-nu*o.sa+nw*o.ca}
   else{const l=hypot(dx,dz)||.001;let rr=o.r;if(o.k=='rock'){if(o.y1-terra(o.x,o.z)<.42)continue;const h=clamp((Y-o.y0)/(o.y1-o.y0),0,1);rr*=Math.sqrt(1-h)*.92}pen=rr+R0-l;if(pen<=0)continue;nx=dx/l;nz=dz/l}
   if(o.lv&&Race.touch(o,fx,fz))break;
   if(soft){S.v*=.985;S.rus=(S.rus||0)-1;if(S.rus<0&&!still){S.rus=5;puff(2600,.14,.22);for(let i=0;i<4;i++)emit(px+R1(.5),Y+.5+Math.random(),pz+R1(.5),R1(2),Math.random()*2,R1(2),1.3,.01+Math.random()*.01,o.k=='bush'?'#5c7a3c':U.uSnow.value>.4?'#f3f6fa':U.uLA.value,2)}break}
   if(o.k=='post'){if(!bent.some(b=>b.o==o)){bent.push({o,t:0,s:fx<0?-1:1});puff(900,.08,.3)}break}
   X+=nx*pen;Z+=nz*pen;const into=-(fx*nx+fz*nz)*Math.sign(S.v||1)*abs(S.v),sd=(-fz*nx+fx*nz)>=0?1:-1;
   if(into>2.2&&into>abs(S.v)*.45)crash(o.k,into);else if(into>0){S.v*=.97;S.psi+=sd*.05}
   S.side=sd;S.sideT=.9;break}}return[X,Z]};
/* marker posts are sprung: they fold and whip back up */
const bent=[];const spring=dt=>{for(let i=bent.length-1;i>=0;i--){const b=bent[i],{c,j,X,x}=b.o;b.t+=dt;const a=b.t>3||c.sol.indexOf(b.o)<0?0:-b.s*1.25*exp(-b.t*1.6)*cos(b.t*8);if(c.sol.indexOf(b.o)>=0)for(const m of[c.post,c.refl]){put(m,j,X,hy(x)-.08,zc(x)-3.25,1,1,1,0,a);m.instanceMatrix.needsUpdate=true}if(!a)bent.splice(i,1)}};
/* sheep graze, wander, and bolt from anything on wheels */
const baa=v=>{if(on&&ac)for(let i=0;i<6;i++)tone(330+(i%2)*46,i*.07,.1,v,'sawtooth')};
const herd=dt=>{for(const c of chunks){if(!c.flk||!c.flk.length||abs(c.id*LEN+40-S.x)>130)continue;const Z=zc(S.x)+S.lat,Y=hy(S.x)+S.alt;c.flk.forEach((h,j)=>{let dx=h.x-S.x,dz=h.z-Z,l=hypot(dx,dz)||1;const y=terra(h.x,h.z),low=Y-y<3.5,run=low&&(l<7||(S.scare>.7&&l<28));h.t-=dt;
  if(run){if(!h.w){h.w=1;if(Math.random()<.4)baa(.05)}const k=4.6;h.vx=damp(h.vx,dx/l*k+HV.z*-.12*Math.sign(dx*-HV.z+dz*HV.x),5,dt);h.vz=damp(h.vz,dz/l*k,5,dt)}else{h.w=0;if(h.t<0){h.t=3+Math.random()*7;h.go=Math.random()<.45?Math.random()*6.3:null}const g=h.go!=null&&h.t>2?.5:0;h.vx=damp(h.vx,g*cos(h.go||0),2,dt);h.vz=damp(h.vz,g*sin(h.go||0),2,dt)}
  h.x+=h.vx*dt;h.z+=h.vz*dt;for(const o of c.sol)if(o.k!='crown'&&o.k!='post'&&o.k!='crag'&&o.k!='deck'){const ex=h.x-o.x,ez=h.z-o.z,m=hypot(ex,ez),q=o.r+.35;if(m<q&&m>0){h.x+=ex/m*(q-m);h.z+=ez/m*(q-m)}}
  if(low&&Y-y<1.1&&(l=hypot(dx=h.x-S.x,dz=h.z-Z))<.95){h.x=S.x+dx/l*.95;h.z=Z+dz/l*.95;h.vx+=dx/l*3;h.vz+=dz/l*3;if(S.v>2){S.v*=.72;S.jolt=max(S.jolt,.25);S.bumpV=-.4;baa(.08);shout('Sorry, sheep.',2)}}
  h.x=clamp(h.x,c.id*LEN+1,c.id*LEN+79);const zz=zc(h.x);h.z=clamp(h.z,zz+14,zz+48);const sp=hypot(h.vx,h.vz);if(sp>.15){let e=-Math.atan2(h.vz,h.vx)-h.a;e-=Math.round(e/PI/2)*PI*2;h.a+=e*min(1,7*dt)}h.p=(h.p||0)+sp*dt*3.4;put(c.sheep,j,h.x-c.id*LEN,terra(h.x,h.z)-.02+abs(sin(h.p))*min(.16,sp*.045),h.z,h.s,h.s,.9,h.a,sin(h.p*2)*min(.12,sp*.03))});c.sheep.instanceMatrix.needsUpdate=true}};
/* the flock are birds with their own momentum: they hold station, scatter from the bell, then come back */
const startle=()=>flock.forEach((b,i)=>{b.wait=.03+Math.random()*.35;b.fl=4+Math.random()*3});
const bt=V(),ba=V();const birds=dt=>{const x=S.x,t=Math.atan(dz(x))+S.psi,fx=cos(t),fz=sin(t),Y=hy(x)+S.alt,Z=zc(x)+S.lat;flock.forEach((b,i)=>{const n=(i>>1)+1.6,sd=i%2?1:-1,jn=S.join>.3+i*.04,A=n*1.7+.6,B=sd*n*1.55;
  if(jn)bt.set(x+A*fx-B*fz,Y+1.1+sin(S.t*1.7+i*2)*.14,Z+A*fz+B*fx);else{const X=x+16+sin(S.t*.06)*22+b.o.x;bt.set(X,Y*.35+16+b.o.y+sin(S.t*.5+i)*.25,min(zc(X)-46,Z-14)+b.o.z)}
  if(!b.p||b.p.distanceTo(bt)>260){b.p=b.p||V();b.p.copy(bt);b.v=V(HV.x,0,HV.z);b.a=-t;b.k=0}
  if(b.wait>0&&(b.wait-=dt)<=0){b.e=V(b.p.x-x,0,b.p.z-Z);if(b.e.length()<1)b.e.set(-fz*sd,0,fx*sd);b.e.normalize();const w=R1(.7);b.e.set(b.e.x*cos(w)-b.e.z*sin(w)+fx*.35,.42+Math.random()*.3,b.e.x*sin(w)+b.e.z*cos(w)+fz*.35);puff(420+Math.random()*300,.22,.12)}
  const flee=b.fl>0&&!(b.wait>0);if(flee){b.fl-=dt;ba.copy(b.e).multiplyScalar(17).sub(b.v).multiplyScalar(1.5);if(b.fl<1.6)ba.y-=6}else{const k=jn?5:1.4,c=jn?4:2;ba.copy(bt).sub(b.p).multiplyScalar(k);ba.x+=(HV.x-b.v.x)*c;ba.z+=(HV.z-b.v.z)*c;ba.y-=b.v.y*c}
  const g=max(0,terra(b.p.x,b.p.z))+2.2;if(b.p.y<g)ba.y+=(g-b.p.y)*14;const m=ba.length(),lim=flee?26:18;if(m>lim)ba.multiplyScalar(lim/m);
  b.v.addScaledVector(ba,dt);const vm=flee?21:max(9,hypot(HV.x,HV.z)+13),vl=b.v.length();if(vl>vm)b.v.multiplyScalar(mix(1,vm/vl,min(1,3*dt)));b.p.addScaledVector(b.v,dt);
  const hs=hypot(b.v.x,b.v.z);if(hs>1.5){let e=-Math.atan2(b.v.z,b.v.x)-b.a;e-=Math.round(e/PI/2)*PI*2;b.a+=e*min(1,6*dt)}const lat=(-sin(-b.a)*ba.x+cos(-b.a)*ba.z);b.k=damp(b.k,clamp(lat*.05,-.95,.95),5,dt);b.ef=damp(b.ef||0,flee?1:min(.6,m/18),4,dt);
  b.w=(b.w||b.ph)+dt*mix(jn&&!flee?(S.air&&!sprint?2.6:5.6):4.2,13,b.ef*b.ef);b.g.position.copy(b.p);b.g.rotation.set(b.k,b.a,clamp(b.v.y/max(5,hs),-.6,.7)*.8,'YZX');const am=.42+b.ef*.38;for(const w of b.ws){w.p.rotation.x=-w.s*sin(b.w)*am;w.o.rotation.x=-w.s*(sin(b.w-.8)*(.5+b.ef*.3)-.1)}})};
const trick=(p=0)=>{if(S.air)return;S.air=1;S.hop=1;S.from=S.odo;S.vy=((S.wet?3.6:3.3)+2.9*p)*bk.hop;if(LV)S.vy+=max(0,S.v*(S.gs||0))*.8;if(!S.wet)S.alt+=.02;if(S.wet)splash(world.position.x,world.position.y+.1,world.position.z,.7+.4*p,HV.x*.3);S.wet=0;puff(700-300*p,.15+.1*p,.3+.2*p)};
/* hold hop to load the legs, let go to jump; in the air the same button does a trick, chosen by what else is held */
const TK={roll:['Barrel roll',1.05,150],flip:['Backflip',.84,250],spin:['Full spin',.6,120]};
const score=(n,p)=>{S.cm=S.cmT>0?S.cm+1:1;S.cmT=3.2;const g=Math.round(p*S.cm);S.pts+=g;if(LV)S.en=min(1,S.en+min(.35,p/600));shout(n+', '+g+' points'+(S.cm>1?' ('+S.cm+' in a row)':''),2.6);if(on&&ac)[0,4,7].forEach((k,i)=>note(660*Math.pow(2,(k+S.cm*2)/12),i*.06,.22,.07,'triangle'))};
const stunt=()=>{if(S.tk||(S.hop?S.hi<.12&&S.vy<0:S.hi<2.2))return;const d=S.ax<-.2?-1:1;S.tk={k:brake?'flip':S.hop?'spin':'roll',t:0,d};puff(560,.3,.35)};
const hopDown=()=>{unpause();if(S.air)stunt();else S.chOn=1},hopUp=()=>{if(!S.chOn)return;S.chOn=0;const c=S.chg;trick(c<.12?0:c)};
/* coming down halfway through a trick is a tumble */
const settle=wet=>{const k=S.tk;S.roll=S.fli=S.spn=0;S.tk=null;if(!k)return;if(k.t>.86)score(TK[k.k][0],TK[k.k][2]);else if(wet)shout('Belly flop.',2.5);else{S.v*=.25;S.jolt=1;S.hitT=S.t;S.bumpV=-1.4;S.cmT=0;puff(130,.25,.9);if(!still)burst(34,'#fffaf3',2.4,.024,2);shout('Tumble. Start the trick earlier.',3)}};
const home=()=>{if(LV){if(Race.g&&Race.g.st=='ride')Race.back('Back a little.');return}S.lat=S.alt=S.psi=S.om=S.vy=S.air=S.hop=S.wet=S.sl=S.wl=0;S.tk=null;S.roll=S.fli=S.spn=0;S.v=5;S.cy=null;shout('Back on the road.',2)};

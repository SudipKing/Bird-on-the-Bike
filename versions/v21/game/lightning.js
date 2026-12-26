/* lightning.js: branching lightning, flashes and thunder */
/* A bolt is a fractal: the line from cloud to ground is broken in half again and again, each new point pushed aside by half as much as the
   last, and forks leave it on the way down and break up the same way. A dim leader gropes down first, then the whole channel lights */
const NLB=3,LSEG=1500,bolts=[...Array(NLB)].map(()=>{const g=new T.BufferGeometry(),n=LSEG*4;for(const[k,s]of[['position',3],['b',3],['k',4]])g.setAttribute(k,new T.BufferAttribute(new Float32Array(n*s),s));const ix=[];for(let i=0;i<LSEG;i++)ix.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2);g.setIndex(ix);
 const u={uA:{value:0},uL:{value:0},uB:{value:0},uPx:dropV.uPx,uFog:U.uFog},o=new T.Mesh(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:`attribute vec3 b;attribute vec4 k;uniform float uA,uL,uB,uPx,uFog;varying float a,x,gl;
  /* k: side, end, width with depth of fork, distance from the cloud */
  void main(){vec3 w=mix(position,b,k.y);float D=length(w-cameraPosition),f=k.z;vec3 s=normalize(cross(b-position,w-cameraPosition));float r=max(f*.34,D*uPx*(.55+f*.9));gl=min(6.,1.+r*0.+7.*f);w+=s*k.x*r*gl;x=k.x;a=(f>.95?1.:.16+.75*f*f)*mix(f>.95?1.:uB,1.,step(.95,f))*uA*step(k.w,uL)+smoothstep(.10,.0,abs(k.w-uL))*step(uL,.999)*1.2*step(k.w,uL);a*=exp(-D*uFog*.35);gl_Position=a<.003?vec4(2.,2.,2.,0.):projectionMatrix*viewMatrix*vec4(w,1.);}`,
  fragmentShader:`varying float a,x,gl;void main(){float d=abs(x)*gl,c=smoothstep(1.15,.35,d),h=pow(max(0.,1.-abs(x)),2.5);gl_FragColor=vec4(vec3(1.,1.08,1.35)*c*a*9.+vec3(.34,.36,1.)*h*a*.75,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));o.frustumCulled=false;o.renderOrder=4;o.visible=false;scene.add(o);return{o,g,u,t:9,on:0}});
/* the points of one jagged line */
const jag=(a,b,rough,n)=>{let p=[a,b];const L0=a.distanceTo(b);let s=L0*rough;for(let k=0;k<n;k++){const q=[];for(let i=0;i<p.length-1;i++){const u=p[i],v=p[i+1],m=u.clone().lerp(v,.5+R1(.12));m.x+=R1(s);m.y+=R1(s*.35);m.z+=R1(s);q.push(u,m)}q.push(p[p.length-1]);p=q;s*=.53}return p};
const forge=(B,top,foot)=>{let n=0;const P=B.g.attributes.position.array,Q=B.g.attributes.b.array,K=B.g.attributes.k.array,H0=top.y-foot.y;
 const seg=(a,b,f)=>{if(n>=LSEG)return;for(let i=0;i<4;i++){const j=n*4+i;P.set([a.x,a.y,a.z],j*3);Q.set([b.x,b.y,b.z],j*3);K.set([i&1?1:-1,i>>1,f,clamp((top.y-(i>>1?b.y:a.y))/H0,0,1)],j*4)}n++};
 const grow=(a,b,f,dep)=>{const pts=jag(a,b,dep?.13:.095,dep==0?7:dep==1?5:dep==2?4:3);for(let i=0;i<pts.length-1;i++){const u=i/(pts.length-1);seg(pts[i],pts[i+1],dep?f*(1-.6*u):1);
   if(dep<3&&u>.06&&u<.92&&Math.random()<(dep==0?.15:dep==1?.13:.1)){const d=V().subVectors(b,a).normalize(),l=a.distanceTo(b)*(dep?.5:.42)*(.35+.65*Math.random())*(1-u*.45);d.x+=R1(1.5);d.z+=R1(1.5);d.y-=.15;d.normalize();const e=pts[i].clone().addScaledVector(d,l);if(e.y>foot.y+3)grow(pts[i],e,dep?f*.62:.62,dep+1)}}};
 grow(top,foot,1,0);
 /* roots spread through the belly of the cloud */
 for(let i=0;i<5;i++){const a=Math.random()*6.28,e=top.clone();e.x+=cos(a)*H0*(.25+.5*Math.random());e.z+=sin(a)*H0*(.25+.5*Math.random());e.y+=R1(H0*.05);grow(top,e,.55,1)}
 B.g.setDrawRange(0,n*6);for(const k of['position','b','k'])B.g.attributes[k].needsUpdate=true};
let stormT=4,sheetT=1.5,softBolt=false,flashA=0,flashQ=[];const boltAt=V(),thq=[];
U.uBolt.value.set(0,1,0,0);
try{softBolt=localStorage.getItem('pelican-soft')=='1'}catch(e){}$('bolS').value=softBolt?'Soft glow':'Full flashes';$('bolS').addEventListener('change',e=>{softBolt=e.target.value=='Soft glow';try{localStorage.setItem('pelican-soft',softBolt?'1':'0')}catch(_){}});
/* thunder: a tearing crack when it is near, then a long roll that arrives in waves as the sound comes from further along the bolt */
const thunderAt=(D,kind)=>{if(!on||!ac)return;const t=ac.currentTime+D/343,near=ss(500,60,D),len=3.2+min(5,D/170)+Math.random()*2,vol=(kind?.35:1)*mix(.55,1.25,near)*.8;
 const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;s.playbackRate.value=.32;l.type='lowpass';l.frequency.setValueAtTime(mix(170,900,near),t);l.frequency.exponentialRampToValueAtTime(60,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+mix(.35,.02,near));let q0=t+.1;while(q0<t+len*.75){q0+=.12+Math.random()*.5;const u=(q0-t)/len;g.gain.exponentialRampToValueAtTime(Math.max(.001,vol*(1-u)*(.25+.75*Math.random())),q0)}g.gain.exponentialRampToValueAtTime(.0001,t+len+.4);s.connect(l);l.connect(g);g.connect(master);s.start(t,Math.random()*2);s.stop(t+len+.5);
 if(near>.15&&!kind)for(let i=0;i<9;i++){const c=ac.createBufferSource(),h=ac.createBiquadFilter(),v=ac.createGain(),w=t+i*.028+Math.random()*.03;c.buffer=nb;h.type='highpass';h.frequency.value=900+Math.random()*1800;v.gain.setValueAtTime(near*(.55-.05*i),w);v.gain.exponentialRampToValueAtTime(.0001,w+.05+Math.random()*.09);c.connect(h);h.connect(v);v.connect(master);c.start(w,Math.random()*2);c.stop(w+.2)}};
/* what a strike does where it lands */
const scorch=(x,y,z,D)=>{thq.push({t:D/343,k:ss(260,40,D)});if(D>240)return;for(let i=0;i<46;i++){const a=Math.random()*6.28,s=2+Math.random()*9;emit(x+R1(.4),y+.3,z+R1(.4),cos(a)*s,3+Math.random()*9,sin(a)*s,.5+Math.random()*.9,.03+.04*Math.random(),i%3?'#ffd9a0':'#fff6e6',12)}
 const wet=y<.3&&(!LV||LV.coast);if(wet)for(let i=0;i<3;i++)splash(x+R1(1.5),0,z+R1(1.5),1.5);else for(let i=0;i<5;i++)fume(x+R1(1),y+.5,z+R1(1),R1(.6)-W[3]*2,1.2+Math.random(),R1(.6),3+Math.random()*2,.6,4.5,'#4a4644',.8,.6)};
const strike=(near)=>{const B=bolts.find(b=>!b.on);if(!B)return;const f=Math.atan2(look.z-eye.z,look.x-eye.x),seen=Math.random()<.8,an=seen?f+R1(cam.aspect>1?.55:.32):Math.random()*6.28;let D=near?55+Math.random()*90:170+Math.random()*620,x=eye.x+cos(an)*D,z=eye.z+sin(an)*D,y=max(0,terra(x,z)),hit=null;if(LV&&!LV.coast)y=terra(x,z);
 /* tall things draw it down: the lighthouse, a mill, a tree */
 const lh=isles[2];if(!LV&&lh.g.visible&&Math.random()<.35){const p=lh.g.position,d=hypot(p.x-eye.x,p.z-eye.z);if(d<650){x=p.x;z=p.z;y=p.y+lhTop;D=d;hit=1}}
 if(near&&!hit){let bd=40;for(const c of chunks)for(const o of c.sol)if((o.k=='tree'||o.k=='mill'||o.k=='pole')&&hypot(o.x-S.x,o.z-zc(S.x)-S.lat)>22){const d=hypot(o.x-x,o.z-z);if(d<bd){bd=d;hit=o}}if(hit){x=hit.x;z=hit.z;y=hit.y1;D=hypot(x-eye.x,z-eye.z)}}
 const top=V(x+R1(90),max(eye.y,0)+190+Math.random()*110+D*.12,z+R1(90)),foot=V(x,y,z);forge(B,top,foot);B.on=1;B.t=0;B.D=D;B.foot=foot;B.p=foot.clone().lerp(top,.35);B.hit=0;B.re=[0,.09+.05*Math.random(),...(Math.random()<.6?[.24+.12*Math.random()]:[])];B.o.visible=true;B.u.uL.value=0;B.u.uA.value=0};
const flashes=(at,k)=>{boltAt.copy(at);flashA=max(flashA,k)};
const lightning=dt=>{const st=ss(.78,1,W[1])*(SV[5]>.5?0:1);if(st>0&&!paused){if((stormT-=dt*st)<0){stormT=2.6+Math.random()*5.5;strike(Math.random()<.28)}
  /* flashes inside the cloud, no bolt to be seen */
  if((sheetT-=dt*st)<0){sheetT=1.1+Math.random()*3.4;const a=Math.random()<.7?Math.atan2(look.z-eye.z,look.x-eye.x)+R1(1):Math.random()*6.3,D=500+Math.random()*900;tmp.set(eye.x+cos(a)*D,260+Math.random()*160,eye.z+sin(a)*D);if(flashA<.2){flashes(tmp,.2+.25*Math.random());if(Math.random()<.5)thunderAt(D,1)}}}
 const calm2=still||softBolt;
 for(const b of bolts){if(!b.on)continue;b.t+=dt;const lead=.13;if(b.t<lead){b.u.uL.value=Math.pow(b.t/lead,.8);b.u.uA.value=.05;continue}if(!b.hit){b.hit=1;scorch(b.foot.x,b.foot.y,b.foot.z,b.D);thunderAt(b.D,0)}const t=b.t-lead;let a=0;b.re.forEach((r0,i)=>{if(t>=r0&&(!calm2||!i))a=max(a,[1,.7,.85][i]*exp(-(t-r0)*(calm2?3:11)))});b.u.uL.value=1;b.u.uA.value=a+.12*exp(-t*3.5);b.u.uB.value=exp(-t*5);if(a>.02)flashes(b.p,a*mix(.55,1,ss(700,80,b.D)));if(t>1.1){b.on=0;b.o.visible=false}}
 for(let i=thq.length-1;i>=0;i--)if((thq[i].t-=dt)<=0){const k=thq[i].k;if(!still&&k>.05){S.jolt=max(S.jolt,k*.4)}if(k>.6&&!LV)startle();thq.splice(i,1)}
 /* the flash falls away fast. Softer lightning keeps it to a slow glow */
 U.uFlash.value=flashA*(calm2?.22:.85);tmp.copy(boltAt).sub(eye).normalize();U.uBolt.value.set(tmp.x,max(tmp.y,.12),tmp.z,flashA*(calm2?.35:1));flashA*=exp(-dt*(calm2?4:13));if(flashA<.004)flashA=0};
/* while it lasts the flash is the sun: hard blue-white light, with shadows thrown away from the bolt */
const flashSun=()=>{const f=U.uFlash.value;if(f<.05||W[1]<.6)return;tmp.copy(boltAt).sub(sun.target.position).normalize();tmp.y=max(tmp.y,.28);tmp.normalize();sun.position.copy(sun.target.position).addScaledVector(tmp,25);sun.color.setRGB(.72,.82,1);sun.intensity=f*13};

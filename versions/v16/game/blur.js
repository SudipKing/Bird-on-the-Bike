/* blur.js: motion blur for each thing by its own speed */
/* From the depth of a pixel the shader finds its place in the world, and from last frame's camera where that place was on screen. Scenery smears by that much. The rider travels with the camera, so rider and bike stay sharp, except for the spokes, which smear round the hub. Animals, birds, snowballs and meteors smear by their own movement */
const NMV=8,smearU={tA:{value:null},uP:{value:new T.Vector2()},tD:{value:null},uLC:{value:new T.Matrix4()},uWC:{value:new T.Matrix4()},uPV:{value:new T.Matrix4()},uPL:{value:new T.Matrix4()},uK:{value:0},uSpan:{value:0},uAF:{value:new T.Vector4()},uWh:{value:new T.Vector4()},uMv:{value:[...Array(NMV)].map(()=>new T.Vector4())},uMd:{value:[...Array(NMV)].map(()=>V())},uNM:{value:0}};
const smearF=`uniform sampler2D tD;uniform mat4 uLC,uWC,uPV,uPL;uniform float uK,uSpan;uniform vec4 uAF,uWh,uMv[${NMV}];uniform vec3 uMd[${NMV}];uniform int uNM;
 /* the rider's own box, in the bike's own space, so the road under the wheels is not part of it */
 bool own(vec2 q,out vec3 l){float z=texture2D(tD,q).x;vec4 a=uLC*vec4(q*2.-1.,z*2.-1.,1.);l=a.xyz/a.w;float up=step(.55,l.y);return l.y>.035&&l.y<2.3&&l.x<uAF.z+uWh.y+.12+.4*up&&l.x>uAF.x-uWh.x-.14-1.3*up&&abs(l.z)<.27+up*(.25+uSpan);}
 void main(){vec3 l;bool me=own(u,l);float z=texture2D(tD,u).x;vec4 c0;
  if(me){vec2 r=l.xy-uAF.xy,f=l.xy-uAF.zw;float a=0.;vec2 h;if(abs(l.z)<.03){if(length(r)<uWh.x){a=uWh.z;h=r;}else if(length(f)<uWh.y){a=uWh.w;h=f;}}h=h*cos(a)+vec2(-h.y,h.x)*sin(a)-h;c0=uPL*vec4(l+vec3(h,0.),1.);if(a==0.){gl_FragColor=texture2D(tA,u);return;}}
  else{vec4 a=uWC*vec4(u*2.-1.,z*2.-1.,1.);vec3 p=a.xyz/a.w;for(int i=0;i<${NMV};i++){if(i>=uNM)break;vec3 q=p-uMv[i].xyz;if(dot(q,q)<uMv[i].w){p-=uMd[i];break;}}c0=uPV*vec4(p,1.);}
  vec2 v=(u-(c0.xy/c0.w*.5+.5))*uK;float m=length(v/uP);if(c0.w<=0.||m<.8){gl_FragColor=texture2D(tA,u);return;}
  v*=min(1.,.05/length(v));float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;vec3 c=texture2D(tA,u).rgb;float w=1.;
  for(int i=0;i<9;i++){vec2 q=u+v*((float(i)+j-4.)/9.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 k;if(own(q,k)!=me)continue;c+=min(texture2D(tA,q).rgb,vec3(12.));w+=1.;}
  gl_FragColor=vec4(c/w,1.);}`;
const mvL=[],mvO=V();let mvF=0;
/* things that move by themselves report where they are, once a frame */
const mover=(o,x,y,z,r)=>{const m=o.mv||(o.mv=V(x,y,z)),ok=o.mf==mvF-1;if(hypot(x-S.x,z-world.position.z)<45){const d=ok?V(x-m.x,y-m.y,z-m.z):V();if(d.lengthSq()<9)mvL.push([hypot(x-eye.x,z-eye.z),x,y,z,r*r,d])}m.set(x,y,z);o.mf=mvF};
const camPV=new T.Matrix4(),rigP=new T.Matrix4(),camP=V(),smM=new T.Matrix4();let smOk=0;
/* true when this frame has something to smear */
const smudge=(rdt,depth)=>{for(const b of flock)if(b.p)mover(b,b.p.x,b.p.y,b.p.z,.95);for(const d of pod)if(d.o.visible)mover(d,d.o.position.x,d.o.position.y,d.o.position.z,1.4);
 for(const c of chunks)if(abs(c.id*LEN+40-S.x)<75)for(const h of c.flk)mover(h,h.x,terra(h.x,h.z)+.5,h.z,.85);
 mvL.sort((a,b)=>a[0]-b[0]);const n=min(NMV,mvL.length);for(let i=0;i<n;i++){const m=mvL[i];smearU.uMv.value[i].set(m[1],m[2],m[3],m[4]);smearU.uMd.value[i].copy(m[5])}smearU.uNM.value=n;mvL.length=0;mvF++;
 smM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);const jump=cam.position.distanceTo(camP),on=smOk&&!still&&!paused&&det!='Low'&&rdt>0&&jump<max(2.5,abs(S.v)*rdt*3)&&(jump>.004||abs(S.ws)>1);
 if(on){const k=min(1,.02/rdt),U1=smearU;U1.tD.value=depth;U1.uPV.value.copy(camPV);U1.uWC.value.copy(smM).invert();U1.uLC.value.copy(rig.matrixWorld).invert().multiply(U1.uWC.value);U1.uPL.value.multiplyMatrices(camPV,rigP);U1.uK.value=k;U1.uSpan.value=.12+S.spread*1.7;
  U1.uAF.value.set(AX[0],AX[1],FX[0],FX[1]);const w=min(.5,abs(S.ws)*rdt/bk.rr),f=min(.5,abs(S.ws)*rdt/bk.fr);U1.uWh.value.set(bk.rr*.93,bk.fr*.93,w,f)}
 camPV.copy(smM);rigP.copy(rig.matrixWorld);camP.copy(cam.position);smOk=1;return on};
